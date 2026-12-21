export type BrandRow = {
    id: number;
    name: string;
    websiteUrl: string | null;
    primaryColor: string;
    secondaryColor: string | null;
    logoHref: string | null;
    archived: boolean;
};

export type BrandPage = {
    data: BrandRow[];
    page: number;
    lastPage: number;
    total: number;
};

export type BrandEdit = {
    id: number;
    name: string;
    websiteUrl: string | null;
    primaryColor: string;
    secondaryColor: string | null;
    logoHref: string | null;
};
