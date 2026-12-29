import express, { Request, Response } from 'express';
import ProfileService from '../service/profile.service';
import { MatchesParams, ProfileParams } from '../model/params.interface';
import { MatchDataRepo } from '../database/repos/MatchDataRepo';

const profileService = new ProfileService();
const matchDataRepo = new MatchDataRepo();

const profileRouter = express.Router();

profileRouter.get(
    '/:region/:playerName/:tag',
    async (req: Request<ProfileParams>, res: Response) => {
        const { region, playerName, tag } = req.params;

        const data = await profileService.getRiotId(region, playerName, tag);

        return res.json(data);
    },
);

profileRouter.get(
    '/:region/:puuid/',
    async (req: Request<MatchesParams>, res: Response) => {
        const { region, puuid } = req.params;

        await matchDataRepo.create({
            matchId: '1234',
            gameDuration: 1234,
            gameEndTimestamp: 12345678,
            gameMode: 'SOLO/DUO',
            gameVersion: '2.16',
            participants: [],
        });

        //const result = await profileService.syncProfile(region, puuid);

        return res.send('check');
    },
);

export default profileRouter;
