import { MatchData } from '../../model/model.interface';
import { db } from '../database';

export class MatchDataRepo {
    async findById(matchId: string) {
        const query = `
            SELECT * FROM match_data
            WHERE match_id = $1
        `;

        const result = await db.query(query, [matchId]);

        return result.rows;
    }

    async findAllByPuuid(puuid: string) {
        const query = ``;
    }

    async create(match: MatchData) {}
}
