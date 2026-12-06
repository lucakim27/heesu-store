import type { ProductsQuery } from "@/types/product";

export function normalizeId(
  rawId: string | string[] | undefined,
): string | null {
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  return id && id.trim() ? id : null;
};

export const queryParamToString = (value: unknown): string => {
  const first = Array.isArray(value) ? value[0] : value;
  return typeof first === "string" ? first : "";
};

export function buildProductsQuery(
  next: ProductsQuery,
): Record<string, string> {
  const query: Record<string, string> = {};
  if (next.category) query.category = next.category;
  if (next.searchText) query.q = next.searchText;
  if (next.page && next.page > 1) query.page = String(next.page);
  return query;
}

export function formatDate(iso: string | undefined): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function toStars(rating: number): string {
  const filled = Math.max(0, Math.min(5, Math.round(rating)));
  return "★".repeat(filled) + "☆".repeat(5 - filled);
}

export function getDiscountedPrice(
  price: number,
  discountPercentage?: number,
): string | undefined {
  if (!discountPercentage || discountPercentage <= 0) return undefined;
  return (price * (1 - discountPercentage / 100)).toFixed(2);
}

export function queryParamToPage(value: unknown): number {
  const page = Number.parseInt(queryParamToString(value), 10);
  return Number.isInteger(page) && page > 0 ? page : 1;
}