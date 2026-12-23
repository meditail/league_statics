import riotFetch from '../utlis/riot-fetch';
import regionMapper from '../utlis/region-mapper';
import {
    GameMode,
    MatchData,
    MatchDetails,
    Role,
    TimelineData,
} from '../model/model.interface';
import { RiotMatchData } from '../model/riot-match.interface';
import TimelineService from './timeline.service';
import MatchService from './match.service';

const matchService = new MatchService();
const timelineService = new TimelineService();

export default class MatchDetailService {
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
    ): Promise<MatchDetails> {
        const mappedregion = regionMapper(region);

        const matchUrl = `https://${mappedregion}.api.riotgames.com/lol/match/v5/matches/${matchId}`;
        const matchData = await matchService.getMatchData(
            matchUrl,
            puuid,
            matchId,
        );

        const timelineUrl = `https://${mappedregion}.api.riotgames.com/lol/match/v5/matches/${matchId}/timeline`;
        const timelineData = await timelineService.getTimelineData(
            timelineUrl,
            matchData.gameVersion,
            puuid,
        );

        return {
            matchData,
            timelineData,
        };
    }
}
