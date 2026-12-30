import { MatchDataRepo } from '../repos/match-data-repo';
import { MatchParticipantRepo } from '../repos/match-participant-repo';
import { CsPerMinuteRepo } from '../repos/cs-per-minute-repo';
import { ParticipantEventRepo } from '../repos/participant-event-repo';
import { AccountDataRepo } from '../repos/acconut-data-repo';

export class SyncService {
    constructor(
        private readonly matchDataRepo = new MatchDataRepo(),
        private readonly matchParticipantRepo = new MatchParticipantRepo(),
        private readonly csPerMinuteRepo = new CsPerMinuteRepo(),
        private readonly participantEventRepo = new ParticipantEventRepo(),
        private readonly accountDataRepo = new AccountDataRepo(),
    ) {}

    async syncProfile(puuid: string) {
        const matches =
            await this.matchDataRepo.findAllMatchDataIdsByPuuid(puuid);

        await this.accountDataRepo.updateLastUpdated(puuid);
    }
}
