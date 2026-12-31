import { CsPerMinuteRepo } from '../database/repos/cs-per-minute-repo';
import { MatchDataRepo } from '../database/repos/match-data-repo';
import { MatchParticipantRepo } from '../database/repos/match-participant-repo';
import { ParticipantEventRepo } from '../database/repos/participant-event-repo';
import {
    CsPerMinuteDB,
    MatchParticipantDB,
    ParticipantEventDB,
} from '../model/db-models.interface';
import { MatchData } from '../model/model.interface';
import {
    toCsPerMinute,
    toParticipant,
    toParticipantEvent,
} from '../utlis/database-mapper';
import logger from '../utlis/logger';

export class MatchDataService {
    constructor(
        private readonly matchDataRepo = new MatchDataRepo(),
        private readonly matchParticipantRepo = new MatchParticipantRepo(),
        private readonly csPerMinuteRepo = new CsPerMinuteRepo(),
        private readonly participantEventRepo = new ParticipantEventRepo(),
    ) {}

    async getMatchesForUser(puuid: string) {
        logger.info('getMatchesForUser is called');

        const matchIds =
            await this.matchDataRepo.findAllMatchDataIdsByPuuid(puuid);

        const [matches, participantsDB, csPerMinute, participantEvents] =
            await Promise.all([
                this.matchDataRepo.findByIds(matchIds),
                this.matchParticipantRepo.findAllByMatchIds(matchIds),
                this.csPerMinuteRepo.findAllByMatchIds(matchIds),
                this.participantEventRepo.findAllByMatchIds(matchIds),
            ]);

        const matchesMap = new Map(
            matches.map((match) => [match.matchId, match]),
        );

        const csPerMinuteMap = this.groupByParticipant(csPerMinute);
        const participantEventsMap = this.groupByParticipant(participantEvents);

        this.attachParticipants(
            participantsDB,
            matchesMap,
            csPerMinuteMap,
            participantEventsMap,
        );

        return matches;
    }

    private groupByParticipant<T extends { matchId: string; puuid: string }>(
        data: T[],
    ): Map<string, T[]> {
        const map = new Map<string, T[]>();

        data.forEach((item) => {
            const key = `${item.matchId}-${item.puuid}`;

            const existing = map.get(key) ?? [];

            existing.push(item);

            map.set(key, existing);
        });

        return map;
    }

    private attachParticipants(
        participantsDB: MatchParticipantDB[],
        matchesMap: Map<string, MatchData>,
        csPerMinuteMap: Map<string, CsPerMinuteDB[]>,
        participantEventsMap: Map<string, ParticipantEventDB[]>,
    ): void {
        participantsDB.forEach((participantDB) => {
            const match = matchesMap.get(participantDB.matchId);

            if (!match) {
                throw new Error('Match not found in DB');
            }

            const participant = toParticipant(participantDB);

            const key = `${participantDB.matchId}-${participantDB.puuid}`;

            const csData = csPerMinuteMap.get(key);

            if (!csData) {
                throw new Error(
                    `Cs not found for participant ${participant.puuid}`,
                );
            }

            participant.timelineData.csPerMinute.push(
                ...csData.map(toCsPerMinute),
            );

            const events = participantEventsMap.get(key) ?? [];

            participant.timelineData.events.push(
                ...events.map(toParticipantEvent),
            );

            match.participants.push(participant);
        });
    }
}
