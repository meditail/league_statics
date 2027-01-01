import logger from './logger';

export interface RiotResponse<T> {
    status: number;
    statusText: string;
    data: T;
}

export default async function riotFetch<T>(
    url: string,
): Promise<RiotResponse<T>> {
    const apiKey = process.env.RIOT_API_KEY || '';

    let response: Response;

    while (true) {
        response = await fetch(url, {
            headers: {
                'X-Riot-Token': apiKey,
            },
        });

        if (response.status !== 429) {
            break;
        }

        const retryAfter = response.headers.get('Retry-After');

        logger.debug(
            {
                url,
            },
            `Rate limit exceeded. Retrying after ${retryAfter || '2'} seconds...`,
        );

        const retryAfterMs = retryAfter ? Number(retryAfter) * 1000 : 2000;

        await new Promise((resolve) => setTimeout(resolve, retryAfterMs));
    }

    const data: T = await response.json();

    return {
        status: response.status,
        statusText: response.statusText,
        data,
    };
}
