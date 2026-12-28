import type {
  Category,
  DummyJsonProduct,
  DummyProductsResponse,
  Product,
  ProductsPage,
  ProductsQuery,
} from "@/types/product";
import { ApiError } from "@/utils/apiError";
import { toProduct, toProductsPage } from "@/utils/productMapper";
import { API_BASE_URL as BASE_URL } from "@/constants/api";
import { buildProductsUrl, buildSearchUrl } from "@/utils/url";

let categoriesCache: Category[] | null = null;

export const productService = {
  async getProducts({ category = "", searchText = "", page = 1, sort = "" }: ProductsQuery = {}, signal?: AbortSignal): Promise<ProductsPage> {
    const url = searchText ? buildSearchUrl({ searchText, page, sort }) : buildProductsUrl({ category, page, sort });

	const response = await fetch(url, { signal });

    if (!response.ok) {
      throw new ApiError(
        `HTTP error! Status: ${response.status}`,
        response.status
      );
    };

    return toProductsPage((await response.json()) as DummyProductsResponse);
  },

  async getCategories(): Promise<Category[]> {
    if (categoriesCache) return categoriesCache;

    try {
      const response = await fetch(`${BASE_URL}/products/categories`);

      if (!response.ok) {
        throw new ApiError(
          `HTTP error! Status: ${response.status}`,
          response.status,
        );
      }
      categoriesCache = (await response.json()) as Category[];
      return categoriesCache;
    } catch (error) {
      console.error("Failed to fetch categories:", error);
      throw error;
    }
  },

  async getProductById(id: string): Promise<Product | null> {
    try {
      const response = await fetch(
        `${BASE_URL}/products/${encodeURIComponent(id)}`,
      );

      if (response.status === 404) return null;
      if (!response.ok) {
        throw new ApiError(
          `HTTP error! Status: ${response.status}`,
          response.status,
        );
      }
      return toProduct((await response.json()) as DummyJsonProduct);
    } catch (error) {
      console.error("Failed to fetch product:", error);
      throw error;
    }
  },

  async getProductsByCategory(category: string | undefined): Promise<ProductsPage> {
	try {
		const response = await fetch(`${BASE_URL}/products/category/${category}`);
		if (!response.ok) {
			throw new ApiError(
			`HTTP error! Status: ${response.status}`,
			response.status,
			);
		};
		return toProductsPage((await response.json()) as DummyProductsResponse);
	} catch (error) {
		console.error("Failed to fetch product:", error);
		throw error;
	};
  }
};
