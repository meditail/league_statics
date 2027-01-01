export interface AccountParams {
    region: string;
    playerName: string;
    tag: string;
}

export interface MatchRouterParams {
    puuid: string;
}

export interface SyncParams {
    region: string;
    puuid: string;
}

export interface InspectMatchParams {
    matchId: string;
}
