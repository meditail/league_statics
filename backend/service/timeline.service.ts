import {
    CsPerMinute,
    ParticipantEvent,
    TimelineData,
} from '../model/model.interface';
import {
    RiotEvent,
    RiotFrame,
    RiotMatchParticipantPartial,
    RiotMatchTimelineData,
} from '../model/riot-match-timeline.interface';
import riotFetch from '../utlis/riot-fetch';
import DDragonService from './ddragon.service';

export default class TimelineService {
    constructor(private readonly ddragonService = new DDragonService()) {}

    async getTimelineData(
        timelineUrl: string,
        patch: string,
    ): Promise<Map<string, TimelineData>> {
        const [riotTimelineData, fullItemList] = await Promise.all([
            riotFetch<RiotMatchTimelineData>(timelineUrl),
            this.ddragonService.getFullItemList(patch),
        ]);

        const participantTimelineMap = new Map<string, TimelineData>();

        for (const participant of riotTimelineData.data.info.participants) {
            participantTimelineMap.set(String(participant.participantId), {
                csPerMinute: [],
                events: [],
            });
        }

        riotTimelineData.data.info.frames.forEach((frame, minute) => {
            for (const [participantId, riotFrameData] of Object.entries(
                frame.participantFrames,
            )) {
                const timeline = participantTimelineMap.get(participantId);

                if (!timeline) {
                    throw new Error('Timeline not found');
                }

                timeline.csPerMinute.push({
                    cs:
                        riotFrameData.minionsKilled +
                        riotFrameData.jungleMinionsKilled,
                    minute,
                });
            }

            for (const event of frame.events) {
                this.processEvent(event, fullItemList, participantTimelineMap);
            }
        });

        return participantTimelineMap;
    }

    private processEvent(
        event: RiotEvent,
        validItemIds: Set<string>,
        timelineMap: Map<string, TimelineData>,
    ): void {
        if (event.type === 'CHAMPION_KILL' && event.victimId) {
            timelineMap.get(event.victimId.toString())?.events.push({
                timestamp: event.timestamp,
                type: 'CHAMPION_KILL',
            });
            return;
        }

        if (
            event.type === 'ITEM_PURCHASED' &&
            event.participantId &&
            event.itemId
        ) {
            const itemIdStr = event.itemId.toString();
            if (validItemIds.has(itemIdStr)) {
                timelineMap.get(event.participantId.toString())?.events.push({
                    itemId: itemIdStr,
                    timestamp: event.timestamp,
                    type: 'ITEM_PURCHASED',
                });
            }
        }
    }
}
