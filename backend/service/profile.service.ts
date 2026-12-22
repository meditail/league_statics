import riotFetch from '../utlis/riot-fetch';
import regionMapper from '../utlis/region-mapper';
import { RiotAccountResponse } from '../model/response.interface';

export default class ProfileService {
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
}
