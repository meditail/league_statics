export interface ProfileParams {
    region: string;
    playerName: string;
    tag: string;
}

export interface MatchesParams {
    region: string;
    puuid: string;
}

export interface MatchDetailsParams {
    region: string;
    puuid: string;
    matchId: string;
}
