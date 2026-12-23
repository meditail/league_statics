import { TimelineData } from '../model/model.interface';
import { RiotMatchTimelineData } from '../model/riot-match-timeline.interface';
import riotFetch from '../utlis/riot-fetch';
import DDragonService from './ddragon.service';

const ddragonService = new DDragonService();

export default class TimelineService {
    async getTimelineData(
        timelineUrl: string,
        patch: string,
        puuid: string,
    ): Promise<TimelineData> {
        const riotTimelineData =
            await riotFetch<RiotMatchTimelineData>(timelineUrl);

        const participant = riotTimelineData.data.info.participants.find(
            (p) => p.puuid === puuid,
        );

        if (!participant) throw new Error(`No participant found`);

        const participantId = participant.participantId;

        const csPerMinute = riotTimelineData.data.info.frames.map(
            (frame) =>
                frame.participantFrames[participantId].minionsKilled +
                frame.participantFrames[participantId].jungleMinionsKilled,
        );

        const deathTimestamps = riotTimelineData.data.info.frames.flatMap(
            (frame) =>
                frame.events
                    .filter(
                        (event) =>
                            event.type === 'CHAMPION_KILL' &&
                            event.victimId === participantId,
                    )
                    .map((event) => event.timestamp),
        );

        const fullItemList: number[] =
            await ddragonService.getFullItemList(patch);

        const itemTimestamps = riotTimelineData.data.info.frames.flatMap(
            (frame) =>
                frame.events
                    .filter(
                        (event) =>
                            event.type === 'ITEM_PURCHASED' &&
                            event.participantId === participantId &&
                            event.itemId &&
                            fullItemList.includes(event.itemId),
                    )
                    .map((event) => ({
                        itemId: event.itemId!,
                        timestamp: event.timestamp,
                    })),
        );

        return { csPerMinute, deathTimestamps, itemTimestamps };
    }
}
