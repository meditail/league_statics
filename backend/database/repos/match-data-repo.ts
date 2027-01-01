import { MatchDataDB } from '../../model/db-models.interface';
import { MatchData } from '../../model/model.interface';
import { db } from '../database';
import { toMatchData } from '../../utlis/database-mapper';
import { PoolClient } from 'pg';

interface MatchDataId {
    match_id: string;
}

export class MatchDataRepo {
    async findById(matchId: string): Promise<MatchData | null> {
        const sql = `
            SELECT 
                match_id AS "matchId",
                game_version AS "gameVersion",
                game_mode AS "gameMode",
                game_duration AS "gameDuration",
                game_end_timestamp AS "gameEndTimestamp" 
            FROM match_data
            WHERE match_id = $1
        `;

        const result = await db.query<MatchDataDB>(sql, [matchId]);

        if (result.rows.length === 0) return null;

        return toMatchData(result.rows[0]);
    }

    async findByIds(matchIds: string[]): Promise<MatchData[]> {
        const sql = `
            SELECT
                match_id AS "matchId",
                game_version AS "gameVersion",
                game_mode AS "gameMode",
                game_duration AS "gameDuration",
                game_end_timestamp AS "gameEndTimestamp" 
            FROM match_data 
            WHERE match_id = ANY($1)
        `;

        const result = await db.query<MatchDataDB>(sql, [matchIds]);

        return result.rows.map(toMatchData);
    }

    async findAllMatchDataIdsByPuuid(puuid: string): Promise<string[]> {
        const sql = `
            SELECT m.match_id
            FROM match_data m
            INNER JOIN match_participant p
            ON m.match_id = p.match_id
            WHERE p.puuid = $1
        `;

        const result = await db.query<MatchDataId>(sql, [puuid]);

        return result.rows.map((m) => m.match_id);
    }

    async create(matchData: MatchData, pool: PoolClient): Promise<void> {
        const sql = `
            INSERT INTO match_data (
                match_id,
                game_mode,
                game_version,
                game_duration,
                game_end_timestamp
            )
            VALUES ($1, $2, $3, $4, $5)
        `;

        await pool.query(sql, [
            matchData.matchId,
            matchData.gameMode,
            matchData.gameVersion,
            matchData.gameDuration,
            matchData.gameEndTimestamp,
        ]);
    }
}
