import riotFetch from '../utlis/riot-fetch';
import regionMapper from '../utlis/region-mapper';
import { MatchResponse } from '../model/response.interface';
import {
    DDragonData,
    DDragonItem,
    MatchData,
    RiotMatchData,
    RiotMatchInfo,
    RiotMatchTimelineData,
    RiotParticipant,
    TimelineData,
} from '../model/model.interface';

export default class MatchService {
    async getMatchesByPuuid(region: string, puuid: string): Promise<string[]> {
        const mappedregion = regionMapper(region);

        const url = `https://${mappedregion}.api.riotgames.com/lol/match/v5/matches/by-puuid/${puuid}/ids?start=0&count=100`;

        const riotData = await riotFetch<string[]>(url);

        if (riotData.status !== 200) {
            throw new Error(
                `Failed to fetch matches: ${riotData.status} ${riotData.statusText}`,
            );
        }

        return riotData.data;
    }

    async getMatchDetails(
        region: string,
        puuid: string,
        matchId: string,
    ): Promise<MatchData> {
        const mappedregion = regionMapper(region);

        const matchUrl = `https://${mappedregion}.api.riotgames.com/lol/match/v5/matches/${matchId}`;
        const matchData = await this.getMatchData(matchUrl, puuid);

        const timelineUrl = `https://${mappedregion}.api.riotgames.com/lol/match/v5/matches/${matchId}/timeline`;
        const riotTimelineData = await this.getTimelineData(
            timelineUrl,
            matchData.gamePatch,
            puuid,
        );

        return {
            riotParticipant: matchData,
            riotTimelineData,
        };
    }

    private async getTimelineData(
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

        const fullItemList: number[] = this.getFullItemList(
            await this.getDdragonData(patch),
        );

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

        return { deathTimestamps, itemTimestamps, csPerMinute };
    }

    private getFullItemList(data: Record<string, DDragonItem>): number[] {
        return Object.entries(data)
            .filter(
                ([_, item]) =>
                    item.maps['11'] &&
                    item.depth &&
                    item.depth >= 3 &&
                    !item.tags.includes('Boots') &&
                    (!item.into || item.into.length === 0),
            )
            .map(([itemId]) => Number(itemId));
    }

    private async getDdragonData(
        patch: string,
    ): Promise<Record<string, DDragonItem>> {
        const versions = await this.getVersions();

        let ddragonVersion = versions.find((version) =>
            version.startsWith(`${patch}.`),
        );

        if (!ddragonVersion) ddragonVersion = versions[0];

        const ddragonUrl = `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/data/en_US/item.json`;

        const ddragonResponse = await fetch(ddragonUrl);

        const ddragonData: DDragonData = await ddragonResponse.json();

        return ddragonData.data;
    }

    private async getMatchData(
        matchInfoUrl: string,
        puuid: string,
    ): Promise<RiotParticipant> {
        const riotData = await riotFetch<RiotMatchData>(matchInfoUrl);

        if (riotData.status !== 200) {
            throw new Error(
                `Failed to fetch match details: ${riotData.status} ${riotData.statusText}`,
            );
        }

        const gamePatch = riotData.data.info.gameVersion
            .split('.')
            .slice(0, 2)
            .join('.');

        const matchData = riotData.data.info.participants.find(
            (p) => p.puuid === puuid,
        );

        if (!matchData) throw new Error(`No participant found`);

        return {
            assists: matchData.assists,
            championId: matchData.championId,
            deaths: matchData.deaths,
            gameDuration: matchData.gameDuration,
            goldEarned: matchData.goldEarned,
            kills: matchData.kills,
            participantId: matchData.participantId,
            puuid: matchData.puuid,
            queueId: matchData.queueId,
            teamPosition: matchData.teamPosition,
            totalDamageDealtToChampions: matchData.totalDamageDealtToChampions,
            totalDamageTaken: matchData.totalDamageTaken,
            visionScore: matchData.visionScore,
            win: matchData.win,
            gamePatch,
        };
    }

    private async getVersions(): Promise<string[]> {
        const response = await fetch(
            'https://ddragon.leagueoflegends.com/api/versions.json',
        );

        const versions: string[] = await response.json();

        return versions;
    }
}
