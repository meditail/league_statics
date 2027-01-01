import express, { Request, Response } from 'express';
import {
    AccountParams,
    InspectMatchParams,
    MatchRouterParams,
} from '../model/params.interface';
import logger from '../utlis/logger';
import { AccountDataService } from '../service/account-data.service';
import regionMapper from '../utlis/region-mapper';
import { CustomResponse } from '../model/response.interface';
import { AccountData } from '../model/model.interface';
import { MatchDataService } from '../service/match-data.service';
import RiotMatchDetailService from '../service/riot-match-detail.service';

const accountRouter = express.Router();
const accountDataService = new AccountDataService();
const matchDataService = new MatchDataService();
const riotMatchDetailService = new RiotMatchDetailService();

accountRouter.get(
    '/:region/:playerName/:tag',
    async (
        req: Request<AccountParams>,
        res: Response<CustomResponse<AccountData>>,
    ) => {
        const { region, playerName, tag } = req.params;

        const mappedRegion = regionMapper(region);

        try {
            const result = await accountDataService.getAccountData(
                mappedRegion,
                playerName,
                tag,
            );

            return res.status(200).json({
                statusCode: 200,
                data: result,
            });
        } catch (err) {
            const errText = 'Failed to fetch account';

            logger.error({ err, mappedRegion, playerName, tag }, errText);

            return res.status(404).json({
                statusCode: 404,
                msg: errText,
            });
        }
    },
);

accountRouter.get(
    '/:puuid',
    async (req: Request<MatchRouterParams>, res: Response) => {
        const { puuid } = req.params;

        try {
            const result = await matchDataService.getMatchesForUser(puuid);

            return res.status(200).json({
                statusCode: 200,
                data: result,
            });
        } catch (err) {
            const errText = 'Failed to fetch matches';

            logger.error({ err, puuid }, errText);

            return res.status(404).json({
                statusCode: 404,
                msg: errText,
            });
        }
    },
);

accountRouter.get(
    '/inspect/:matchId',
    async (req: Request<InspectMatchParams>, res: Response) => {
        const { matchId } = req.params;

        const result = await riotMatchDetailService.getMatchDetails(
            'europe',
            matchId,
        );

        return res.status(200).json({
            statusCode: 200,
            data: result,
        });
    },
);

export default accountRouter;
