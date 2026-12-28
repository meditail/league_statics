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
        CREATE TABLE match_participant (
            match_id VARCHAR(64),
            puuid VARCHAR(128),
            participant_id SMALLINT,

            champion_id INT,
            champion_name VARCHAR(64),
            role VARCHAR(16),
            result VARCHAR(4),

            vision_score INT,
            total_damage_dealt_to_champions INT,
            golde_earned INT,
            total_damage_taken INT,

            kills INT,
            deaths INT,
            assists INT,

            PRIMARY KEY (match_id, puuid),

            FOREIGN KEY (match_id) REFERENCES match_data(match_id)
        );
    `);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {};
