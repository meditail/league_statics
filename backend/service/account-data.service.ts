import { AccountDataRepo } from '../database/repos/acconut-data-repo';
import { AccountData } from '../model/model.interface';
import RiotAccountService from './riot-account.service';
import logger from '../utlis/logger';

export class AccountDataService {
    constructor(
        private readonly accountDataRepo = new AccountDataRepo(),
        private readonly riotAccountService = new RiotAccountService(),
    ) {}

    async getAccountData(
        region: string,
        playerName: string,
        tag: string,
    ): Promise<AccountData> {
        logger.info('getAccountData is called');

        const accountData =
            await this.accountDataRepo.findByRegionPlayerNameTag(
                region,
                playerName,
                tag,
            );

        if (accountData) {
            logger.debug(accountData, 'Account found in DB');
            return accountData;
        }

        logger.info('Account not found. Fetching from Riot API');
        const puuid = await this.riotAccountService.getRiotId(
            region,
            playerName,
            tag,
        );

        logger.debug({ puuid }, 'puuid found');

        const newAccountData: AccountData = {
            puuid,
            playerName,
            tag,
            region,
            lastUpdated: null,
        };

        await this.accountDataRepo.createOrUpdate(newAccountData);
        logger.debug(newAccountData, 'Created or updated account data');

        return newAccountData;
    }
}
