export default function riotFetch(url: string): Promise<Response> {
    const apiKey = process.env.RIOT_API_KEY || '';
    return fetch(url, {
        headers: {
            'X-Riot-Token': apiKey,
        },
    });
}
