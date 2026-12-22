export default function regionMapper(region: string): string {
    const regionLC = region.toLowerCase();

    // europe
    if (regionLC.includes('eu')) return 'europe';

    // asia
    if (regionLC.includes('kr')) return 'asia';
    if (regionLC.includes('jp')) return 'asia';
    if (regionLC.includes('asia')) return 'asia';

    // americas
    if (regionLC.includes('na')) return 'americas';
    if (regionLC.includes('br')) return 'americas';
    if (regionLC.includes('americas')) return 'americas';

    throw new Error(`Unknown Riot region: ${region}`);
}
