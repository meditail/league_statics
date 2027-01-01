import { PoolClient } from 'pg';
import { ParticipantEventDB } from '../../model/db-models.interface';
import { db } from '../database';

export class ParticipantEventRepo {
    async findAllByMatchId(matchId: string): Promise<ParticipantEventDB[]> {
        const sql = `
                SELECT 
                    id as "id",
                    match_id as "matchId",
                    puuid as "puuid"
                    type as "type",
                    timestamp as "timestamp",
                    item_id as "itemId"
                FROM participant_event
                WHERE match_id = $1
            `;

        const result = await db.query<ParticipantEventDB>(sql, [matchId]);

        return result.rows;
    }

    async findAllByMatchIds(matchId: string[]): Promise<ParticipantEventDB[]> {
        const sql = `
                SELECT 
                    id as "id",
                    match_id as "matchId",
                    puuid as "puuid",
                    type as "type",
                    timestamp as "timestamp",
                    item_id as "itemId"
                FROM participant_event
                WHERE match_id = ANY($1)
            `;

        const result = await db.query<ParticipantEventDB>(sql, [matchId]);

        return result.rows;
    }

    async createMany(
        participantEvent: ParticipantEventDB[],
        pool: PoolClient,
    ): Promise<void> {
        if (participantEvent.length === 0) return;

        const values: unknown[] = [];

        const varCount = 5;

        const placeholders = participantEvent.map((item, index) => {
            const offset = index * varCount;

            values.push(
                item.matchId,
                item.puuid,
                item.type,
                item.timestamp,
                item.itemId ?? null,
            );

            return `(${Array.from(
                { length: varCount },
                (_, i) => `$${offset + i + 1}`,
            ).join(', ')})`;
        });

        const sql = `
                INSERT INTO participant_event (
                    match_id,
                    puuid,
                    type,
                    timestamp,
                    item_id
                )
                VALUES ${placeholders.join(', ')}
            `;

        await pool.query(sql, values);
    }
}
