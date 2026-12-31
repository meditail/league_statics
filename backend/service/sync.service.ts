import { CsPerMinuteRepo } from '../database/repos/cs-per-minute-repo';
import { MatchDataRepo } from '../database/repos/match-data-repo';
import { MatchParticipantRepo } from '../database/repos/match-participant-repo';
import { ParticipantEventRepo } from '../database/repos/participant-event-repo';
import RiotMatchDetailService from './riot-match-detail.service';

export class SyncService {
    constructor(
        private readonly riotMatchDetailService = new RiotMatchDetailService(),
        private readonly matchDataRepo = new MatchDataRepo(),
        private readonly matchParticipantRepo = new MatchParticipantRepo(),
        private readonly csPerMinuteRepo = new CsPerMinuteRepo(),
        private readonly participantEventRepo = new ParticipantEventRepo(),
    ) {}

    async sync(region: string, puuid: string) {
        const riotMatchIds =
            await this.riotMatchDetailService.getMatchesByPuuid(region, puuid);

        const alreadySavedMatches =
            await this.matchDataRepo.findAllMatchDataIdsByPuuid(puuid);

        const newMatchesId = riotMatchIds.filter(
            (id) => !alreadySavedMatches.includes(id),
        );
    }

    private processMatches(region: string, puuid: string) {
        const matchDetails = await this.riotMatchDetailService.getMatchDetails(
            region,
            puuid,
        );
    }
}
