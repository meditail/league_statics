import { DDragonItemData, DDragonItem } from '../model/ddragon-item.interface';

export default class DDragonService {
    private versions: string[] | null = null;
    private itemCache = new Map<string, Record<string, DDragonItem>>();

    async getFullItemList(patch: string): Promise<Set<string>> {
        if (!this.versions) this.versions = await this.getVersions();

        let ddragonVersion = this.versions.find((version) =>
            version.startsWith(`${patch}.`),
        );

        if (!ddragonVersion) ddragonVersion = this.versions[0];

        const ddragonItemData = await this.getDDragonItemData(ddragonVersion);

        return new Set(
            Object.entries(ddragonItemData)
                .filter(
                    ([_, item]) =>
                        item.maps['11'] &&
                        item.depth &&
                        item.depth >= 3 &&
                        !item.tags.includes('Boots') &&
                        (!item.into || item.into.length === 0),
                )
                .map(([itemId]) => itemId),
        );
    }

    clearCache(): void {
        this.versions = null;
        this.itemCache.clear();
    }

    private async getVersions(): Promise<string[]> {
        const response = await fetch(
            'https://ddragon.leagueoflegends.com/api/versions.json',
        );

        if (!response.ok) {
            throw new Error(
                `Failed to fetch DDragon versions: ${response.status}`,
            );
        }

        const versions: string[] = await response.json();

        if (!versions || versions.length === 0) {
            throw new Error('No ddragon versions found');
        }

        return versions;
    }

    private async getDDragonItemData(
        ddragonVersion: string,
    ): Promise<Record<string, DDragonItem>> {
        const cached = this.itemCache.get(ddragonVersion);

        if (cached) return cached;

        const ddragonItemResponse = await fetch(
            `https://ddragon.leagueoflegends.com/cdn/${ddragonVersion}/data/en_US/item.json`,
        );

        const ddragonItemData: DDragonItemData =
            await ddragonItemResponse.json();

        this.itemCache.set(ddragonVersion, ddragonItemData.data);

        return ddragonItemData.data;
    }
}
