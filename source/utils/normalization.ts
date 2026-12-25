import type { ProductSort, ProductsQuery } from "@/types/product";

export function queryParamToString (value: unknown): string {
    const first = Array.isArray(value) ? value[0] : value;
    return typeof first === "string" ? first : "";
};

export function buildProductsQuery(newProductsQuery: ProductsQuery): Record<string, string> {
    const query: Record<string, string> = {};

    if (newProductsQuery.category) {
        query.category = newProductsQuery.category;
    };

    if (newProductsQuery.searchText) {
        query.q = newProductsQuery.searchText;
    };

    if (newProductsQuery.page && newProductsQuery.page > 1) {
        query.page = String(newProductsQuery.page);
    };

    if (newProductsQuery.sort) {
        query.sort = newProductsQuery.sort;
    };
    
    return query;
};

export function formatDate(iso: string | undefined, lang = "en"): string {
    if (!iso) return "";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString(lang === "ko" ? "ko-KR" : "en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};

export function toStars(rating: number): string {
    const filled = Math.max(0, Math.min(5, Math.round(rating)));
    return "★".repeat(filled) + "☆".repeat(5 - filled);
};

export function getDiscountedPrice(price: number, discountPercentage?: number,): string | undefined {
    if (!discountPercentage || discountPercentage <= 0) return undefined;
    return (price * (1 - discountPercentage / 100)).toFixed(2);
};

// ignores anything typed into the URL that isn't a known sort
export function queryParamToSort(value: unknown): ProductSort {
    const sort = queryParamToString(value);
    return sort === "price-asc" || sort === "price-desc" || sort === "rating-desc" || sort === "rating-asc" ? sort : "";
};

export function queryParamToPage(value: unknown): number {
    const page = Number.parseInt(queryParamToString(value), 10);
    return Number.isInteger(page) && page > 0 ? page : 1;
};