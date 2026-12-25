import type { ProductsQuery } from "@/types/product";
import { API_BASE_URL, LIST_FIELDS } from "@/constants/api";
import { PAGE_SIZE } from "@/constants/pagination";

function addSortToParams(params: URLSearchParams, sort: ProductsQuery["sort"]) {
  if (!sort) return;
  const [sortBy = "", order = ""] = sort.split("-");
  params.set("sortBy", sortBy);
  params.set("order", order);
};

export function buildProductsUrl({ category, page = 1, sort }: ProductsQuery): string {
  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    skip: String((page - 1) * PAGE_SIZE),
    select: LIST_FIELDS
  });

  addSortToParams(params, sort);

  if (category) {
    return `${API_BASE_URL}/products/category/${encodeURIComponent(category)}?${params}`;
  };

  return `${API_BASE_URL}/products?${params}`;
};

export function buildSearchUrl({ searchText = "", page = 1, sort }: ProductsQuery): string {
  const params = new URLSearchParams({
    q: searchText,
    limit: String(PAGE_SIZE),
    skip: String((page - 1) * PAGE_SIZE),
    select: LIST_FIELDS
  });

  addSortToParams(params, sort);

  return `${API_BASE_URL}/products/search?${params}`;
};
