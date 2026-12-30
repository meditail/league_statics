export interface AccountData {
    puuid: string;
    region: string;
    playerName: string;
    tag: string;
    lastUpdated: Date | null;
}

export interface MatchData {
    matchId: string;
    gameVersion: string;
    gameMode: GameMode;
    gameDuration: number;
    gameEndTimestamp: number;
    participants: Participant[];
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

    timelineData: TimelineData;
}

export interface TimelineData {
    csPerMinute: CsPerMinute[];
    events: ParticipantEvent[];
}

export interface CsPerMinute {
    minute: number;
    cs: number;
}

export interface ParticipantEvent {
    type: EventType;
    timestamp: number;
    itemId?: string;
}

export type EventType = 'CHAMPION_KILL' | 'ITEM_PURCHASED';

export type Role = 'Top' | 'Jgl' | 'Mid' | 'Sup' | 'Adc';
export type GameMode = 'SOLO/DUO' | 'FLEX' | 'UNRANKED';
export type Result = 'WIN' | 'LOSS';
