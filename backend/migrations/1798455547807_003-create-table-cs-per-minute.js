/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
    pgm.sql(`
        CREATE TABLE cs_per_minute (
            match_id VARCHAR(64) NOT NULL,
            puuid VARCHAR(128) NOT NULL,
            minute SMALLINT NOT NULL,
            cs SMALLINT,

            PRIMARY KEY (match_id, puuid, minute),

            FOREIGN KEY (match_id, puuid)
                REFERENCES match_participant(match_id, puuid)
        );
    `);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {};
