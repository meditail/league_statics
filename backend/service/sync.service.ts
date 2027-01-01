import { CsPerMinuteRepo } from '../database/repos/cs-per-minute-repo';
import { MatchDataRepo } from '../database/repos/match-data-repo';
import { MatchParticipantRepo } from '../database/repos/match-participant-repo';
import { ParticipantEventRepo } from '../database/repos/participant-event-repo';
import { AccountDataRepo } from '../database/repos/acconut-data-repo';
import { withTransaction } from '../database/transaction';
import { toParticipantDB } from '../utlis/database-mapper';
import logger from '../utlis/logger';
import RiotMatchDetailService from './riot-match-detail.service';

export class SyncService {
    constructor(
        private readonly riotMatchDetailService = new RiotMatchDetailService(),
        private readonly matchDataRepo = new MatchDataRepo(),
        private readonly matchParticipantRepo = new MatchParticipantRepo(),
        private readonly csPerMinuteRepo = new CsPerMinuteRepo(),
        private readonly participantEventRepo = new ParticipantEventRepo(),
        private readonly accountDataRepo = new AccountDataRepo(),
    ) {}

    async sync(puuid: string): Promise<void> {
        logger.debug('Fetching matchIds...');

        const accountData = await this.accountDataRepo.findByPuuid(puuid);

        logger.debug(accountData, `Account data for puuid ${puuid}`);

        if (!accountData) {
            throw new Error(`Account data not found for puuid ${puuid}.`);
        }

        if (
            accountData.lastUpdated &&
            accountData.lastUpdated > new Date(Date.now() - 30 * 60 * 1000)
        ) {
            logger.info(`Account data for puuid ${puuid} is up to date.`);
            return;
        }

        const riotMatchIds =
            await this.riotMatchDetailService.getMatchesByPuuid(
                accountData.region,
                puuid,
            );

        logger.debug('Fetching alreadySavedMatches...');

        const alreadySavedMatches =
            await this.matchDataRepo.findAllMatchDataIdsByPuuid(puuid);

        const savedMatchIds = new Set(alreadySavedMatches);

        const newMatchesId = riotMatchIds.filter(
            (id) => !savedMatchIds.has(id),
        );

        logger.info(
            `Found ${newMatchesId.length} new matches for puuid ${puuid}.`,
        );

        await this.accountDataRepo.updateLastUpdated(puuid);

        for (const [index, matchId] of newMatchesId.entries()) {
            try {
                logger.info(
                    `Processing match ${matchId} for puuid ${puuid} (${index + 1}/${newMatchesId.length})...`,
                );
                await this.processMatches(accountData.region, matchId);

                logger.info(`Finished saving match ${matchId} to database.`);
            } catch (error) {
                logger.error(
                    error,
                    `Error processing match ${matchId} for puuid ${puuid}:`,
                );
            }
        }

        logger.info(`Sync finished for puuid ${puuid}.`);
    }

    private async processMatches(region: string, matchId: string) {
        const matchData = await this.riotMatchDetailService.getMatchDetails(
            region,
            matchId,
        );

        await withTransaction(async (client) => {
            await this.matchDataRepo.create(matchData, client);

            await this.matchParticipantRepo.createMany(
                matchData.participants.map((p) => toParticipantDB(p, matchId)),
                client,
            );

            await this.csPerMinuteRepo.createMany(
                matchData.participants.flatMap((p) =>
                    p.timelineData.csPerMinute.map((cs) => ({
                        ...cs,
                        matchId,
                        puuid: p.puuid,
                    })),
                ),
                client,
            );

            await this.participantEventRepo.createMany(
                matchData.participants.flatMap((p) =>
                    p.timelineData.events.map((event) => ({
                        ...event,
                        matchId,
                        puuid: p.puuid,
                    })),
                ),
                client,
            );
        });
    }
}
