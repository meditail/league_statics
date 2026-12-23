export interface RiotMatchData {
    info: RiotMatchInfo;
}

interface RiotMatchInfo {
    gameVersion: string;
    queueId: number;
    gameEndTimestamp: number;
    gameDuration: number;
    participants: RiotMatchParticipant[];
}

interface RiotMatchParticipant {
    puuid: string;
    participantId: string;
    championId: number;
    championName: string;

    teamPosition: string;
    win: boolean;

    visionScore: number;

    totalDamageDealtToChampions: number;
    goldEarned: number;
    totalDamageTaken: number;

    kills: number;
    deaths: number;
    assists: number;
}
