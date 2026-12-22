import express, { Request, Response } from 'express';
import ProfileService from '../service/profile.service';
import { ProfileParams } from '../model/params.interface';

const profileService = new ProfileService();

const profileRouter = express.Router();

profileRouter.get(
    '/:region/:playerName/:tag',
    async (req: Request<ProfileParams>, res: Response) => {
        const { region, playerName, tag } = req.params;

        const data = await profileService.getRiotId(region, playerName, tag);

        return res.json(data);
    },
);

export default profileRouter;
