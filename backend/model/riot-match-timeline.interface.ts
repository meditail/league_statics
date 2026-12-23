export interface RiotMatchTimelineData {
    info: RiotMatchTimelineInfo;
}

interface RiotMatchTimelineInfo {
    participants: RiotMatchParticipantPartial[];
    frames: RiotFrame[];
}

interface RiotMatchParticipantPartial {
    puuid: string;
    participantId: string;
}

interface RiotFrame {
    participantFrames: Record<string, RiotFrameData>;
    events: RiotEvent[];
}

interface RiotFrameData {
    jungleMinionsKilled: number;
    minionsKilled: number;
}

interface RiotEvent {
    type: RiotEventType;
    timestamp: number;
    victimId?: string;
    participantId?: string;
    itemId?: number;
}

type RiotEventType = 'CHAMPION_KILL' | 'ITEM_PURCHASED';
