import { PoolClient } from 'pg';
import { CsPerMinuteDB } from '../../model/db-models.interface';
import { db } from '../database';

export class CsPerMinuteRepo {
    async findAllByMatchId(matchId: string): Promise<CsPerMinuteDB[]> {
        const sql = `
            SELECT 
                match_id as "matchId",
                puuid as "puuid",
                minute as "minute",
                cs as "cs"
            FROM cs_per_minute
            WHERE match_id = $1
        `;

        const result = await db.query<CsPerMinuteDB>(sql, [matchId]);

        return result.rows;
    }

    async findAllByMatchIds(matchIds: string[]): Promise<CsPerMinuteDB[]> {
        const sql = `
            SELECT 
                match_id as "matchId",
                puuid as "puuid",
                minute as "minute",
                cs as "cs"
            FROM cs_per_minute
            WHERE match_id = ANY($1)
        `;

        const result = await db.query<CsPerMinuteDB>(sql, [matchIds]);

        return result.rows;
    }

    async createMany(
        csPerMinute: CsPerMinuteDB[],
        pool: PoolClient,
    ): Promise<void> {
        if (csPerMinute.length === 0) return;

        const values: unknown[] = [];

        const varCount = 4;

        const placeholders = csPerMinute.map((item, index) => {
            const offset = index * varCount;

            values.push(item.matchId, item.puuid, item.minute, item.cs);

            return `(${Array.from(
                { length: varCount },
                (_, i) => `$${offset + i + 1}`,
            ).join(', ')})`;
        });

        const sql = `
            INSERT INTO cs_per_minute (
                match_id,
                puuid,
                minute,
                cs
            )
            VALUES ${placeholders.join(', ')}
        `;

        await pool.query(sql, values);
    }
}
