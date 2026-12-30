import express, { Request, Response } from 'express';
import { MatchRouterParams } from '../model/params.interface';

const matchRouter = express.Router();

matchRouter.get(
    '/:puuid',
    async (req: Request<MatchRouterParams>, res: Response) => {
        const { puuid } = req.params;
    },
);

export default matchRouter;
