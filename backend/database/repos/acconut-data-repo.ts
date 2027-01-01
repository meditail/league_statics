import { AccountDataDB } from '../../model/db-models.interface';
import { AccountData } from '../../model/model.interface';
import { toAccountData } from '../../utlis/database-mapper';
import { db } from '../database';

export class AccountDataRepo {
    async create(accountData: AccountData) {
        const sql = `
            INSERT INTO account_data(
                puuid,
                region,
                player_name,
                tag
            )
            VALUES ($1, $2, $3. $4)
        `;

        await db.query(sql, [
            accountData.puuid,
            accountData.region,
            accountData.playerName,
            accountData.tag,
        ]);
    }

    async findByRegionPlayerNameTag(
        region: string,
        playerName: string,
        tag: string,
    ): Promise<AccountData | null> {
        const sql = `
            SELECT 
                puuid as "puuid",
                region as "region",
                player_name as "playerName",
                tag as "tag",
                last_updated as "lastUpdated"
            FROM account_data
            WHERE 
                region = $1
                AND player_name = $2
                AND tag = $3
        `;

        const result = await db.query<AccountDataDB>(sql, [
            region,
            playerName,
            tag,
        ]);

        if (result.rows.length === 0) return null;

        return toAccountData(result.rows[0]);
    }

    async createOrUpdate(accountData: AccountData): Promise<void> {
        const sql = `
            INSERT INTO account_data (
                puuid,
                region,
                player_name,
                tag
            )
            VALUES ($1, $2, $3, $4)
            ON CONFLICT (puuid)
            DO UPDATE SET
                region = EXCLUDED.region,
                player_name = EXCLUDED.player_name,
                tag = EXCLUDED.tag
        `;

        await db.query<AccountDataDB>(sql, [
            accountData.puuid,
            accountData.region,
            accountData.playerName,
            accountData.tag,
        ]);
    }

    async updateRegionPlayerNameTag(accountData: AccountData): Promise<void> {
        const sql = `
            UPDATE account_data
            SET 
                region = $1,
                player_name = $2,
                tag = $3
            WHERE 
                puuid = $4

        `;

        await db.query(sql, [
            accountData.region,
            accountData.playerName,
            accountData.tag,
            accountData.puuid,
        ]);
    }

    async updateLastUpdated(puuid: string): Promise<void> {
        const sql = `
        UPDATE account_data
        SET last_updated = CURRENT_TIMESTAMP
        WHERE puuid = $1
    `;

        await db.query(sql, [puuid]);
    }

    async findByPuuid(puuid: string): Promise<AccountData | null> {
        const sql = `
            SELECT 
                puuid as "puuid",
                region as "region",
                player_name as "playerName",
                tag as "tag",
                last_updated as "lastUpdated"
            FROM account_data
            WHERE puuid = $1
        `;

        const result = await db.query<AccountDataDB>(sql, [puuid]);

        if (result.rows.length === 0) return null;

        return toAccountData(result.rows[0]);
    }
}
