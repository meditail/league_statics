import express, { Request, Response } from 'express';
import ProfileService from '../service/profile.service';
import MatchDetailService from '../service/match-detail.service';
import { MatchesParams, ProfileParams } from '../model/params.interface';

const profileService = new ProfileService();
const matchDetailService = new MatchDetailService();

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

        const result = await profileService.syncProfile(region, puuid);

        return res.send(result);
    },
);

export default profileRouter;
