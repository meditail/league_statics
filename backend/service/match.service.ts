import { GameMode, MatchData, Role } from '../model/model.interface';
import { RiotMatchData } from '../model/riot-match.interface';
import riotFetch from '../utlis/riot-fetch';

export default class MatchService {
    async getMatchData(
        matchInfoUrl: string,
        puuid: string,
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

        const selectedParticipant = riotData.data.info.participants.find(
            (p) => p.puuid === puuid,
        );

        if (!selectedParticipant) throw new Error(`No participant found`);

        return {
            matchId,
            gameVersion,
            gameMode: this.convertToGameMode(riotData.data.info.queueId),
            gameDuration: riotData.data.info.gameDuration,
            gameEndTimestamp: riotData.data.info.gameEndTimestamp,
            selectedParticipant: {
                puuid: selectedParticipant.puuid,
                participantId: selectedParticipant.participantId,
                championId: selectedParticipant.championId,
                championName: selectedParticipant.championName,

                role: this.convertToRole(selectedParticipant.teamPosition),
                result: selectedParticipant.win ? 'WIN' : 'LOSS',

                visionScore: selectedParticipant.visionScore,

                totalDamageDealtToChampions:
                    selectedParticipant.totalDamageDealtToChampions,
                goldEarned: selectedParticipant.goldEarned,
                totalDamageTaken: selectedParticipant.totalDamageTaken,

                kills: selectedParticipant.kills,
                deaths: selectedParticipant.deaths,
                assists: selectedParticipant.assists,
            },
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
}
