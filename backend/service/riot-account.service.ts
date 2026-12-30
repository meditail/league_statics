import riotFetch from '../utlis/riot-fetch';
import { RiotAccountResponse } from '../model/riot-response.interface';

export default class RiotAccountService {
    async getRiotId(
        region: string,
        playerName: string,
        tag: string,
    ): Promise<string> {
        const url = `https://${region}.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${playerName}/${tag}`;

        const riotData = await riotFetch<RiotAccountResponse>(url);

        if (riotData.status !== 200) {
            throw new Error(
                `Failed to fetch Riot ID: ${riotData.status} ${riotData.statusText}`,
            );
        }

        return riotData.data.puuid;
    }
}
