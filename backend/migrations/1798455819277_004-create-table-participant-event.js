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
        CREATE TABLE participant_event (
            id SERIAL PRIMARY KEY,
            match_id VARCHAR(64) NOT NULL,
            puuid VARCHAR(128) NOT NULL,

            type VARCHAR(64) NOT NULL,
            timestamp INT NOT NULL,
            item_id INT,

            FOREIGN KEY (match_id, puuid)
                REFERENCES match_participant(match_id, puuid)
        ),
    `);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {};
