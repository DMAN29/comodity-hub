import seedConstants from "../constants/mock-data";

type Primitive = string | number | boolean | null | undefined;

type GenericObject = Record<string, any>;

interface Pagination {
    currentPage: number;
    pageSize: number;
    totalItems: number;
}

type ListResponse<T> = {
    pagination: Pagination;
} & Record<string, T[] | Pagination>;

interface CrudOptions<T> {
    storageKey: string;
    seedPath: string;
    idPrefix: string;
    responseKey?: string;
    prepareCreate?: (data: Partial<T>, rows: T[]) => T;
    prepareUpdate?: (oldItem: T, data: Partial<T>, rows: T[]) => T;
}

interface ListParams {
    page?: number;
    limit?: number;
    search?: string;
}

interface BaseRow {
    _id: string;
    [key: string]: any;
}

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value));

const getByPath = (obj: GenericObject, path: string): any =>
    path.split(".").reduce((acc: any, key: string) => acc?.[key], obj);

const matchesSearch = (item: any, search: string = ""): boolean => {
    const term = String(search || "").trim().toLowerCase();

    if (!term) return true;

    return Object.values(item || {}).some((value) => {
        if (value === null || typeof value === "undefined") return false;

        if (typeof value === "object") {
            return matchesSearch(value, term);
        }

        return String(value).toLowerCase().includes(term);
    });
};

const paginate = <T,>(
    items: T[],
    page: number = 1,
    limit: number = 10
) => {
    const currentPage = Number(page) || 1;
    const pageSize = Number(limit) || 10;
    const totalItems = items.length;

    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;

    return {
        items: items.slice(start, end),
        pagination: {
            currentPage,
            pageSize,
            totalItems,
        },
    };
};

export function createMockCrudService<T extends BaseRow>({
    storageKey,
    seedPath,
    idPrefix,
    responseKey = "data",
    prepareCreate,
    prepareUpdate,
}: CrudOptions<T>) {
    const read = (): T[] => {
        const existing = window.localStorage.getItem(storageKey);

        if (existing) {
            return JSON.parse(existing);
        }

        const seeded = clone(getByPath(seedConstants as GenericObject, seedPath) || []).map(
            (item: any, index: number) => ({
                ...item,
                _id: item._id || item.id || `${idPrefix}-${index + 1}`,
            })
        );

        window.localStorage.setItem(storageKey, JSON.stringify(seeded));

        return seeded;
    };

    const write = (items: T[]) => {
        window.localStorage.setItem(storageKey, JSON.stringify(items));
    };

    return {
        list(params: ListParams = {}): Promise<ListResponse<T>> {
            const rows = read().filter((item) =>
                matchesSearch(item, params.search)
            );

            const { items, pagination } = paginate(
                rows,
                params.page,
                params.limit
            );

            return Promise.resolve({
                [responseKey]: items,
                pagination,
            } as ListResponse<T>);
        },

        add(data: Partial<T>): Promise<{ message: string; data: T }> {
            const rows = read();

            const item: T = prepareCreate
                ? prepareCreate(data, rows)
                : ({
                    ...data,
                    _id: `${idPrefix}-${Date.now()}`,
                    createdAt:
                        (data as Partial<T> & { createdAt?: string }).createdAt ??
                        new Date().toISOString(),
                } as unknown as T);

            rows.unshift(item);
            write(rows);

            return Promise.resolve({
                message: "Added successfully",
                data: item,
            });
        },

        update(
            id: string,
            data: Partial<T>
        ): Promise<{ message: string; data?: T }> {
            const existingRows = read();

            const rows = existingRows.map((item) =>
                item._id === id
                    ? prepareUpdate
                        ? prepareUpdate(item, data, existingRows)
                        : { ...item, ...data, _id: id }
                    : item
            );

            write(rows);

            return Promise.resolve({
                message: "Updated successfully",
                data: rows.find((item) => item._id === id),
            });
        },

        delete(id: string | string[]): Promise<{ message: string }> {
            const ids = Array.isArray(id) ? id : [id];

            const rows = read().filter((item) => !ids.includes(item._id));

            write(rows);

            return Promise.resolve({
                message: "Deleted successfully",
            });
        },
    };
}