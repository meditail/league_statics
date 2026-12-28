export interface RiotMatchTimelineData {
    info: RiotMatchTimelineInfo;
}

export interface RiotMatchTimelineInfo {
    participants: RiotMatchParticipantPartial[];
    frames: RiotFrame[];
}

export interface RiotMatchParticipantPartial {
    puuid: string;
    participantId: number;
}

export interface RiotFrame {
    participantFrames: Record<string, RiotFrameData>;
    events: RiotEvent[];
}

export interface RiotFrameData {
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

export type RiotEventType = 'CHAMPION_KILL' | 'ITEM_PURCHASED';
