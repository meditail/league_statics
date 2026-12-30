import { AccountDataRepo } from '../database/repos/acconut-data-repo';
import { CsPerMinuteRepo } from '../database/repos/cs-per-minute-repo';
import { MatchDataRepo } from '../database/repos/match-data-repo';
import { MatchParticipantRepo } from '../database/repos/match-participant-repo';
import { ParticipantEventRepo } from '../database/repos/participant-event-repo';
import { toParticipant } from '../utlis/database-mapper';
import logger from '../utlis/logger';

export class MatchDataService {
    constructor(
        private readonly matchDataRepo = new MatchDataRepo(),
        private readonly matchParticipantRepo = new MatchParticipantRepo(),
        private readonly csPerMinuteRepo = new CsPerMinuteRepo(),
        private readonly participantEventRepo = new ParticipantEventRepo(),
        private readonly accountDataRepo = new AccountDataRepo(),
    ) {}

    async getMatchesForUser(puuid: string) {
        logger.info('getMatchesForUser is called');

        const matchIds =
            await this.matchDataRepo.findAllMatchDataIdsByPuuid(puuid);

        const matches = await this.matchDataRepo.findByIds(matchIds);

        const participantsDB =
            await this.matchParticipantRepo.findAllByMatchIds(matchIds);

        const matchesMap = new Map(
            matches.map((match) => [match.matchId, match]),
        );

        participantsDB.forEach((participantDB) => {
            const match = matchesMap.get(participantDB.matchId);

            if (!match) {
                throw new Error('Match not found in DB');
            }

            match.participants.push(toParticipant(participantDB));
        });

        return matches;
    }
}
