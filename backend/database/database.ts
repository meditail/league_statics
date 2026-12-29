import { Pool } from 'pg';

export const db = new Pool({
    user: 'postgres',
    password: 'mysecretpassword',
    host: process.env.DB_HOST,
    port: 5432,
    database: 'league_statics',
});
