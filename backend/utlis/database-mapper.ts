import {
    AccountDataDB,
    MatchDataDB,
    MatchParticipantDB,
} from '../model/db-models.interface';
import {
    AccountData,
    GameMode,
    MatchData,
    Participant,
    Result,
    Role,
} from '../model/model.interface';

export function toMatchData(matchData: MatchDataDB): MatchData {
    return {
        matchId: matchData.matchId,
        gameDuration: matchData.gameDuration,
        gameEndTimestamp: matchData.gameEndTimestamp,
        gameMode: matchData.gameMode as GameMode,
        gameVersion: matchData.gameVersion,
        participants: [],
    };
}

export function toParticipant(participant: MatchParticipantDB): Participant {
    return {
        puuid: participant.puuid,
        participantId: participant.participantId,
        championId: participant.championId,
        championName: participant.championName,

        role: participant.role as Role,
        result: participant.result as Result,

        visionScore: participant.visionScore,

        totalDamageDealtToChampions: participant.totalDamageDealtToChampions,
        goldEarned: participant.goldEarned,
        totalDamageTaken: participant.totalDamageTaken,

        kills: participant.kills,
        deaths: participant.deaths,
        assists: participant.assists,

        timelineData: {
            csPerMinute: [],
            events: [],
        },
    };
}

export function toAccountData(accountData: AccountDataDB): AccountData {
    return {
        puuid: accountData.puuid,
        lastUpdated: accountData.lastUpdated,
        playerName: accountData.playerName,
        region: accountData.region,
        tag: accountData.tag,
    };
}
