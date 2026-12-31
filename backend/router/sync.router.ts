import express, { Request, Response } from 'express';
import { MatchRouterParams } from '../model/params.interface';

const syncRouter = express.Router();

syncRouter.get(
    '/:puuid',
    async (req: Request<MatchRouterParams>, res: Response) => {
        const { puuid } = req.params;
    },
);

export default syncRouter;
