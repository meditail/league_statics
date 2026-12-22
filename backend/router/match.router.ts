import express, { Request, Response } from 'express';
import { MatchDetailsParams, MatchesParams } from '../model/params.interface';
import MatchService from '../service/match.service';

const matchService = new MatchService();

const matchRouter = express.Router();

matchRouter.get(
    '/:region/:puuid',
    async (req: Request<MatchesParams>, res: Response) => {
        const { region, puuid } = req.params;

        const matches = await matchService.getMatchesByPuuid(region, puuid);

        return res.json(matches);
    },
);

matchRouter.get(
    '/:region/:puuid/:matchId',
    async (req: Request<MatchDetailsParams>, res: Response) => {
        const { region, puuid, matchId } = req.params;

        const data = await matchService.getMatchDetails(region, puuid, matchId);

        return res.json(data);
    },
);

export default matchRouter;
