import riotFetch from '../utlis/riot-fetch';
import { MatchData } from '../model/model.interface';
import RiotMatchService from './riot-match.service';

export default class RiotMatchDetailService {
    constructor(private readonly matchService = new RiotMatchService()) {}

    async getMatchesByPuuid(region: string, puuid: string): Promise<string[]> {
        const url = `https://${region}.api.riotgames.com/lol/match/v5/matches/by-puuid/${puuid}/ids?start=0&count=100`;

        const riotData = await riotFetch<string[]>(url);

        if (riotData.status !== 200) {
            throw new Error(
                `Failed to fetch matches: ${riotData.status} ${riotData.statusText}`,
            );
        }

        return riotData.data;
    }

    async getMatchDetails(region: string, matchId: string): Promise<MatchData> {
        const matchUrl = `https://${region}.api.riotgames.com/lol/match/v5/matches/${matchId}`;
        const matchData = await this.matchService.getMatchData(
            matchUrl,
            matchId,
        );

        return matchData;
    }
}
