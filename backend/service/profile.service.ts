import riotFetch from '../utlis/riot-fetch';
import regionMapper from '../utlis/region-mapper';
import { RiotAccountResponse } from '../model/response.interface';
import MatchDetailService from './match-detail.service';

export default class ProfileService {
    constructor(
        private readonly matchDetailService = new MatchDetailService(),
    ) {}

    async getRiotId(
        region: string,
        playerName: string,
        tag: string,
    ): Promise<RiotAccountResponse> {
        const mappedregion = regionMapper(region);

        const url = `https://${mappedregion}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${playerName}/${tag}`;

        const riotData = await riotFetch<RiotAccountResponse>(url);

        if (riotData.status !== 200) {
            throw new Error(
                `Failed to fetch Riot ID: ${riotData.status} ${riotData.statusText}`,
            );
        }

        return riotData.data;
    }

    async syncProfile(region: string, puuid: string) {
        const jobId = crypto.randomUUID();

        /*this.startSync(jobId, region, puuid).catch((error) => {
            console.error(`[SYNC ${jobId}] Fatal error:`, error);
        });*/

        const matchIds = await this.matchDetailService.getMatchesByPuuid(
            region,
            puuid,
        );

        const result = await this.matchDetailService.getMatchDetails(
            region,
            matchIds[0],
        );

        return result;
    }

    private async startSync(
        jobId: string,
        region: string,
        puuid: string,
    ): Promise<void> {
        console.log(`[SYNC ${jobId}] Started`);

        const matchIds = await this.matchDetailService.getMatchesByPuuid(
            region,
            puuid,
        );

        console.log(`[SYNC ${jobId}] Found ${matchIds.length} matches`);

        const results = [];

        for (let i = 0; i < matchIds.length; i++) {
            console.log(`[SYNC ${jobId}] Start: ${i}`);
            const result = await this.matchDetailService.getMatchDetails(
                region,
                matchIds[i],
            );
            console.log(`[SYNC ${jobId}] End: ${i}`);

            results.push(result);
        }
    }
}
