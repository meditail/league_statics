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

export interface RiotMatchParticipant {
    puuid: string;
    participantId: number;
    championId: number;
    championName: string;

    teamPosition: string;
    individualPosition: string;
    positionAssignedByMatchmaking: string;

    win: boolean;

    visionScore: number;

    totalDamageDealtToChampions: number;
    goldEarned: number;
    totalDamageTaken: number;

    kills: number;
    deaths: number;
    assists: number;
}
