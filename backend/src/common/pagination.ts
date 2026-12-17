export const MAX_LIMIT = 100;

export type PageQuery = { page: number; limit: number };
export type Paginated<T> = { items: T[]; total: number; page: number; limit: number };

export const toPageQuery = (page: number, limit: number): PageQuery => ({
    page: Math.max(1, page),
    limit: Math.min(Math.max(1, limit), MAX_LIMIT),
});

export const skipTake = ({page, limit}: PageQuery) => ({skip: (page - 1) * limit, take: limit});

export const searchTerms = (search?: string): string[] =>
    (search ?? '').trim().split(/\s+/).filter(Boolean);
