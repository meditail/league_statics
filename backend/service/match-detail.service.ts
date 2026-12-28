import riotFetch from '../utlis/riot-fetch';
import regionMapper from '../utlis/region-mapper';
import { MatchData } from '../model/model.interface';
import MatchService from './match.service';

export default class MatchDetailService {
    constructor(private readonly matchService = new MatchService()) {}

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

    async getMatchDetails(region: string, matchId: string): Promise<MatchData> {
        const mappedregion = regionMapper(region);

        const matchUrl = `https://${mappedregion}.api.riotgames.com/lol/match/v5/matches/${matchId}`;
        const matchData = await this.matchService.getMatchData(
            matchUrl,
            matchId,
        );

        return matchData;
    }
}
