export interface DDragonItemData {
    data: Record<string, DDragonItem>;
}

export interface DDragonItem {
    name: string;
    maps: Record<string, boolean>;
    from?: string[];
    into?: string[];
    depth?: number;
    tags: string[];
}
