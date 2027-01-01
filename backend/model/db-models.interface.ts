export interface MatchDataDB {
    matchId: string;
    gameVersion: string;
    gameMode: string;
    gameDuration: number;
    gameEndTimestamp: number;
}

export interface MatchParticipantDB {
    matchId: string;
    puuid: string;
    participantId: string;
    championId: number;
    championName: string;

    role: string;
    result: string;

    visionScore: number;

    totalDamageDealtToChampions: number;
    goldEarned: number;
    totalDamageTaken: number;

    kills: number;
    deaths: number;
    assists: number;
}

export interface CsPerMinuteDB {
    matchId: string;
    puuid: string;
    minute: number;
    cs: number;
}

export interface ParticipantEventDB {
    id?: number;
    matchId: string;
    puuid: string;

    type: string;
    timestamp: number;
    itemId?: string;
}

export interface AccountDataDB {
    puuid: string;
    region: string;
    playerName: string;
    tag: string;
    lastUpdated: Date | null;
}
