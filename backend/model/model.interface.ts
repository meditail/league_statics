export interface MatchDetails {
    matchData: MatchData;
    timelineData: TimelineData;
}

export interface MatchData {
    gameVersion: string;
    gameMode: GameMode;
    gameDuration: number;
    gameEndTimestamp: number;
    selectedParticipant: Participant;
}

export interface Participant {
    puuid: string;
    participantId: string;
    championId: number;
    championName: string;

    role: Role;
    result: Result;

    visionScore: number;

    totalDamageDealtToChampions: number;
    goldEarned: number;
    totalDamageTaken: number;

    kills: number;
    deaths: number;
    assists: number;
}

export interface TimelineData {
    csPerMinute: number[];
    deathTimestamps: number[];
    itemTimestamps: ItemTimestamps[];
}

interface ItemTimestamps {
    itemId: number;
    timestamp: number;
}

export type Role = 'Top' | 'Jgl' | 'Mid' | 'Sup' | 'Adc';
export type GameMode = 'SOLO/DUO' | 'FLEX' | 'UNRANKED';
type Result = 'WIN' | 'LOSS';
