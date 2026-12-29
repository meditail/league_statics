import { MatchParticipantDB } from '../../model/db-models.interface';
import { db } from '../database';
import { toParticipant } from '../../utlis/database-mapper';
import { Participant } from '../../model/model.interface';

export class MatchParticipantRepo {
    async findAllByMatchId(matchId: string): Promise<Participant[]> {
        const sql = `
            SELECT 
                match_id AS "matchId",
                puuid AS "puuid",
                participant_id AS "participantId",
                champion_id AS "championId",
                champion_name AS "championName",
                role AS "role" ,
                result AS "result",
                vision_score AS "visionScore",
                total_damage_dealt_to_champions AS "totalDamageDealtToChampions",
                gold_earned AS "goldEarned",
                total_damage_taken AS "totalDamageTaken" ,
                kills AS "kills",
                deaths AS "deaths",
                assists AS "assists" 
            FROM match_participant
            WHERE match_id = $1
        `;

        const result = await db.query<MatchParticipantDB>(sql, [matchId]);

        return result.rows.map(toParticipant);
    }

    async findAllByMatchIds(matchIds: string[]): Promise<MatchParticipantDB[]> {
        if (matchIds.length === 0) return [];

        const sql = `
        SELECT
            match_id AS "matchId",
            puuid AS "puuid",
            participant_id AS "participantId",
            champion_id AS "championId",
            champion_name AS "championName",
            role AS "role",
            result AS "result",
            vision_score AS "visionScore",
            total_damage_dealt_to_champions AS "totalDamageDealtToChampions",
            gold_earned AS "goldEarned",
            total_damage_taken AS "totalDamageTaken",
            kills AS "kills",
            deaths AS "deaths",
            assists AS "assists"
        FROM match_participant
        WHERE match_id = ANY($1)
    `;

        const result = await db.query<MatchParticipantDB>(sql, [matchIds]);

        return result.rows;
    }

    async create(participant: Participant, matchId: string): Promise<void> {
        const sql = `
            INSERT INTO match_participant(
                match_id,
                puuid,
                participant_id,
                champion_id,
                champion_name,

                role,
                result,

                vision_score,

                total_damage_dealt_to_champions,
                gold_earned,
                total_damage_taken,

                kills,
                deaths,
                assists
            )
            VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
        `;

        await db.query(sql, [
            matchId,
            participant.puuid,
            participant.participantId,
            participant.championId,
            participant.championName,

            participant.role,
            participant.result,

            participant.visionScore,

            participant.totalDamageDealtToChampions,
            participant.goldEarned,
            participant.totalDamageTaken,

            participant.kills,
            participant.deaths,
            participant.assists,
        ]);
    }

    async createMany(participants: MatchParticipantDB[]): Promise<void> {
        if (participants.length === 0) return;

        const values: unknown[] = [];

        const varCount = 14;

        const placeholders = participants.map((participant, index) => {
            const offset = index * varCount;

            values.push(
                participant.matchId,
                participant.puuid,
                participant.participantId,
                participant.championId,
                participant.championName,

                participant.role,
                participant.result,

                participant.visionScore,

                participant.totalDamageDealtToChampions,
                participant.goldEarned,
                participant.totalDamageTaken,

                participant.kills,
                participant.deaths,
                participant.assists,
            );

            return `(${Array.from(
                { length: varCount },
                (_, i) => `$${offset + i + 1}`,
            ).join(', ')})`;
        });

        const sql = `
        INSERT INTO match_participant (
            match_id,
            puuid,
            participant_id,
            champion_id,
            champion_name,
            role,
            result,
            vision_score,
            total_damage_dealt_to_champions,
            gold_earned,
            total_damage_taken,
            kills,
            deaths,
            assists
        )
        VALUES ${placeholders.join(', ')}
    `;

        await db.query(sql, values);
    }
}
