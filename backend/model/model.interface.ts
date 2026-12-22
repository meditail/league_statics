export interface MatchData {
    riotParticipant: RiotParticipant;
    riotTimelineData: TimelineData;
}

interface ItemTimestamps {
    itemId: number;
    timestamp: number;
}

type Role = 'TOP' | 'JGL' | 'MID' | 'SUP' | 'ADC';
type GameMode = 'SOLO/DUO' | 'FLEX' | 'UNRANKED';
type Result = 'WIN' | 'LOSS';

export interface RiotMatchData {
    info: RiotMatchInfo;
}

export interface RiotMatchInfo {
    gameVersion: string;
    participants: RiotParticipant[];
}

export interface RiotParticipant {
    puuid: string;
    win: boolean;
    visionScore: number;
    totalDamageDealtToChampions: number;
    goldEarned: number;
    totalDamageTaken: number;
    gameDuration: number;
    kills: number;
    deaths: number;
    assists: number;
    teamPosition: string;
    queueId: number;
    championId: number;
    participantId: string;
    gamePatch: string;
}

export interface TimelineData {
    csPerMinute: number[];
    deathTimestamps: number[];
    itemTimestamps: ItemTimestamps[];
}

export interface DDragonData {
    data: Record<string, DDragonItem>;
}

export interface DDragonItem {
    name: string;
    maps: Record<string, boolean>;
    from?: string[];
    into?: string[];
    depth?: number;
    tags: string[];
}

export interface RiotMatchTimelineData {
    info: RiotMatchTimelineInfo;
}

export interface RiotMatchTimelineInfo {
    participants: RiotParticipant[];
    frames: RiotFrame[];
}

export interface RiotFrame {
    participantFrames: Record<string, FrameData>;
    events: RiotEvent[];
}

export interface FrameData {
    jungleMinionsKilled: number;
    minionsKilled: number;
}

export interface RiotEvent {
    type: RiotEventType;
    timestamp: number;
    victimId?: string;
    participantId?: string;
    itemId?: number;
}

type RiotEventType = 'CHAMPION_KILL' | 'ITEM_PURCHASED';
