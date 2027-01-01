import { PoolClient } from 'pg';
import { db } from './database';

export async function withTransaction<T>(
    callback: (client: PoolClient) => Promise<T>,
): Promise<T> {
    const client = await db.connect();

    try {
        await client.query('BEGIN');

        const result = await callback(client);

        await client.query('COMMIT');

        return result;
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
}
