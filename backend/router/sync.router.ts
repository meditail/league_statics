import express, { Request, Response } from 'express';
import { MatchRouterParams, SyncParams } from '../model/params.interface';
import logger from '../utlis/logger';
import { SyncService } from '../service/sync.service';

const syncRouter = express.Router();

const syncService = new SyncService();

syncRouter.get('/:puuid', async (req: Request<SyncParams>, res: Response) => {
    const { puuid } = req.params;

    syncService.sync(puuid).catch((error) => {
        logger.error('Sync failed:', error);
    });

    res.status(200).json({
        msg: 'Sync started',
        statusCode: 200,
    });
});

export default syncRouter;
