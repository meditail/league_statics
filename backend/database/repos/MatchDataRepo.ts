import { MatchData } from '../../model/model.interface';
import { db } from '../database';

export class MatchDataRepo {
    async findById(matchId: string) {
        const query = `
            SELECT * FROM match_data
            WHERE match_id = $1
        `;

        const result = await db.query<MatchData>(query, [matchId]);

        console.log(result.rows);

        return result.rows;
    }

    async findAllByPuuid(puuid: string) {
        const query = ``;
    }

    async create(matchData: MatchData) {
        const query = `
            INSERT INTO match_data (
                match_id,
                game_mode,
                game_version,
                game_duration,
                game_end_timestamp
            )
            VALUES ($1, $2, $3, $4, $5)
        `;

        const result = await db.query(query, [
            matchData.matchId,
            matchData.gameMode,
            matchData.gameVersion,
            matchData.gameDuration,
            matchData.gameEndTimestamp,
        ]);

        console.log(result.rows);
    }
}
