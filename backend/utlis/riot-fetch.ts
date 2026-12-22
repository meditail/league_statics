export interface RiotResponse<T> {
    status: number;
    statusText: string;
    data: T;
}

export default async function riotFetch<T>(
    url: string,
): Promise<RiotResponse<T>> {
    const apiKey = process.env.RIOT_API_KEY || '';

    const response = await fetch(url, {
        headers: {
            'X-Riot-Token': apiKey,
        },
    });

    const data: T = await response.json();

    return {
        status: response.status,
        statusText: response.statusText,
        data,
    };
}
