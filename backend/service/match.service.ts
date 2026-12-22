import riotFetch from '../utlis/riot-fetch';
import regionMapper from '../utlis/region-mapper';
import { MatchResponse } from '../model/response.interface';
import {
    RiotMatchData,
    RiotMatchInfo,
    RiotMatchTimelineData,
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
    ): Promise<any> {
        const mappedregion = regionMapper(region);

        const matchInfoUrl = `https://${mappedregion}.api.riotgames.com/lol/match/v5/matches/${matchId}`;
        const timelineUrl = `https://${mappedregion}.api.riotgames.com/lol/match/v5/matches/${matchId}/timeline`;

        const riotData = await riotFetch<RiotMatchData>(matchInfoUrl);
        const riotTimelineData =
            await riotFetch<RiotMatchTimelineData>(timelineUrl);

        const gamePatch = riotData.data.info.gameVersion
            .split('.')
            .slice(0, 2)
            .join('.');

        const versions = await this.getVersions();

        const ddragonVersion = versions.find((version) =>
            version.startsWith(`${gamePatch}.`),
        );

        const ddragonUrl = `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/data/en_US/item.json`;

        const ddragonResponse = await fetch(ddragonUrl);

        const ddragonData = await ddragonResponse.json();

        if (riotData.status !== 200 || riotTimelineData.status !== 200) {
            throw new Error(
                `Failed to fetch match details: ${riotData.status} ${riotData.statusText}`,
            );
        }

        const matchData = riotData.data.info.participants.find(
            (p) => p.puuid === puuid,
        );

        if (!matchData) return;

        const result = matchData.win;
        const visionScore = matchData.visionScore;
        const dmgToChamnpion = matchData.totalDamageDealtToChampions;
        const goldEarned = matchData.goldEarned;
        const dmgTaken = matchData.totalDamageTaken;
        const gameDuration = matchData.gameDuration;
        const kda = [matchData.kills, matchData.deaths, matchData.assists];
        const role = matchData.teamPosition;
        const gameMode = matchData.queueId;
        const championId = matchData.championId;

        const participant = riotTimelineData.data.info.participants.find(
            (p) => p.puuid === puuid,
        );

        if (!participant) return;

        const participantId = participant.participantId;

        let csPerMinute = [];

        if (role === 'JGL') {
            csPerMinute = riotTimelineData.data.info.frames.map(
                (frame) =>
                    frame.participantFrames[participantId].jungleMinionsKilled,
            );
        } else {
            csPerMinute = riotTimelineData.data.info.frames.map(
                (frame) => frame.participantFrames[participantId].minionsKilled,
            );
        }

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

        const completedItemIds = new Set(
            Object.entries(ddragonData.data)
                .filter(
                    ([_, item]) => item.depth === 3 && item.maps['11'] === true,
                )
                .map(([id]) => Number(id)),
        );

        const builds = riotTimelineData.data.info.frames.flatMap((frame) =>
            frame.events
                .filter(
                    (event) =>
                        event.type === 'ITEM_PURCHASED' &&
                        event.participantId === participantId &&
                        completedItemIds.includes(event.itemId!),
                )
                .map((event) => ({
                    itemId: event.itemId,
                    timestamp: event.timestamp,
                })),
        );

        return builds;
    }

    private async getVersions(): Promise<string[]> {
        const response = await fetch(
            'https://ddragon.leagueoflegends.com/api/versions.json',
        );

        const versions: string[] = await response.json();

        return versions;
    }
}
