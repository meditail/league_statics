import {
    GameMode,
    MatchData,
    Participant,
    Role,
} from '../model/model.interface';
import {
    RiotMatchData,
    RiotMatchParticipant,
} from '../model/riot-match.interface';
import riotFetch from '../utlis/riot-fetch';
import RiotTimelineService from './riot-timeline.service';

export default class RiotMatchService {
    constructor(private readonly timelineService = new RiotTimelineService()) {}

    async getMatchData(
        matchInfoUrl: string,
        matchId: string,
    ): Promise<MatchData> {
        const riotData = await riotFetch<RiotMatchData>(matchInfoUrl);

        if (riotData.status !== 200) {
            throw new Error(
                `Failed to fetch match details: ${riotData.status} ${riotData.statusText}`,
            );
        }

        const gameVersion = riotData.data.info.gameVersion
            .split('.')
            .slice(0, 2)
            .join('.');

        const timelineData = await this.timelineService.getTimelineData(
            matchInfoUrl + '/timeline',
            gameVersion,
        );

        const participants: Participant[] = riotData.data.info.participants.map(
            (participant) => ({
                puuid: participant.puuid,
                participantId: String(participant.participantId),
                championId: participant.championId,
                championName: participant.championName,

                role: this.convertToRole(this.getPlayerPosition(participant)),
                result: participant.win ? 'WIN' : 'LOSS',

                visionScore: participant.visionScore,

                totalDamageDealtToChampions:
                    participant.totalDamageDealtToChampions,
                goldEarned: participant.goldEarned,
                totalDamageTaken: participant.totalDamageTaken,

                kills: participant.kills,
                deaths: participant.deaths,
                assists: participant.assists,

                timelineData: timelineData.get(
                    String(participant.participantId),
                ) ?? {
                    csPerMinute: [],
                    events: [],
                },
            }),
        );

        if (participants.length !== 10) {
            throw new Error('Not enough participants');
        }

        return {
            matchId,
            gameVersion,
            gameMode: this.convertToGameMode(riotData.data.info.queueId),
            gameDuration: riotData.data.info.gameDuration,
            gameEndTimestamp: riotData.data.info.gameEndTimestamp,
            participants: participants,
        };
    }

    private convertToGameMode(queueId: number): GameMode {
        switch (queueId) {
            case 420:
                return 'SOLO/DUO';
            case 440:
                return 'FLEX';
            case 400:
                return 'UNRANKED';
            default:
                throw new Error(`Game Mode not supported: ${queueId}`);
        }
    }

    private convertToRole(teamPosition: string): Role {
        switch (teamPosition) {
            case 'TOP':
                return 'Top';
            case 'JUNGLE':
                return 'Jgl';
            case 'MIDDLE':
                return 'Mid';
            case 'BOTTOM':
                return 'Adc';
            case 'UTILITY':
                return 'Sup';
            default:
                throw new Error(`teamPosition unknown: ${teamPosition}`);
        }
    }

    private getPlayerPosition(participant: RiotMatchParticipant): string {
        const positions = [
            participant.teamPosition,
            participant.individualPosition,
            participant.positionAssignedByMatchmaking,
        ];

        const position = positions.find((position) =>
            ['TOP', 'JUNGLE', 'MIDDLE', 'BOTTOM', 'UTILITY'].includes(position),
        );

        if (!position) {
            throw new Error(
                `No valid position found for participant ${participant.puuid}`,
            );
        }

        return position;
    }
}
