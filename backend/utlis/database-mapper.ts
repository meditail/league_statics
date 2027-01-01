import {
    AccountDataDB,
    CsPerMinuteDB,
    MatchDataDB,
    MatchParticipantDB,
    ParticipantEventDB,
} from '../model/db-models.interface';
import {
    AccountData,
    CsPerMinute,
    EventType,
    GameMode,
    MatchData,
    Participant,
    ParticipantEvent,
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

export function toCsPerMinute(csPerMinute: CsPerMinuteDB): CsPerMinute {
    return {
        cs: csPerMinute.cs,
        minute: csPerMinute.minute,
    };
}

export function toParticipantEvent(
    participantEvent: ParticipantEventDB,
): ParticipantEvent {
    return {
        timestamp: participantEvent.timestamp,
        type: participantEvent.type as EventType,
        itemId: participantEvent.itemId,
    };
}

export function toParticipantDB(
    participant: Participant,
    matchId: string,
): MatchParticipantDB {
    return {
        matchId,
        puuid: participant.puuid,
        participantId: participant.participantId,
        championId: participant.championId,
        championName: participant.championName,

        role: participant.role,
        result: participant.result,

        visionScore: participant.visionScore,

        totalDamageDealtToChampions: participant.totalDamageDealtToChampions,
        goldEarned: participant.goldEarned,
        totalDamageTaken: participant.totalDamageTaken,

        kills: participant.kills,
        deaths: participant.deaths,
        assists: participant.assists,
    };
}
