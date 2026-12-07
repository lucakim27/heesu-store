import type { ProductsQuery } from "@/types/product";
import { API_BASE_URL, LIST_FIELDS } from "@/constants/api";
import { PAGE_SIZE } from "@/constants/pagination";

export function buildProductsUrl({
  category,
  page = 1,
}: Pick<ProductsQuery, "category" | "page">): string {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    skip: String((page - 1) * PAGE_SIZE),
    select: LIST_FIELDS,
  });

  if (category) {
    return `${API_BASE_URL}/products/category/${encodeURIComponent(category)}?${params}`;
  }
  return `${API_BASE_URL}/products?${params}`;
}

export function buildSearchUrl({
  searchText = "",
  page = 1,
}: Pick<ProductsQuery, "searchText" | "page">): string {
  const params = new URLSearchParams({
    q: searchText, // DummyJSON's search parameter is called q
    limit: String(PAGE_SIZE),
    skip: String((page - 1) * PAGE_SIZE),
    select: LIST_FIELDS,
  });

  return `${API_BASE_URL}/products/search?${params}`;
}
