CREATE TABLE MatchDetailsForParticipant (
    puuid VARCHAR(128),
    matchId VARCHAR(32),
    gameVersion VARCHAR(8),
    gameMode VARCHAR(8),


    PRIMARY KEY (puuid, machtId) 
);