import { computed, onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import * as Sentry from '@sentry/vue';
import type { Product, Category } from '@/types/product';
import { productService } from '@/services/productService';
import type { useProductsQuery } from '@/composables/useProductsQuery';
import { PAGE_SIZE } from '@/constants/pagination';

type ProductsQuery = ReturnType<typeof useProductsQuery>;

export function useProductList({
	selectedCategory,
	activeQuery,
	currentPage,
	selectedSort,
	setPage,
}: ProductsQuery) {
	const route = useRoute();

	const products = ref<Product[]>([]);
	const categories = ref<Category[]>([]);
	const total = ref(0);
	const isLoading = ref(true);
	const errorMessage = ref<string | null>(null);

	const totalPages = computed(() => Math.ceil(total.value / PAGE_SIZE));

	let controller: AbortController | null = null;

	async function loadProducts() {
		controller?.abort();
		const current = new AbortController();
		controller = current;

		isLoading.value = true;
		errorMessage.value = null;

		try {
			const result = await productService.getProducts(
				{
					category : selectedCategory.value,
					searchText : activeQuery.value,
					page : currentPage.value,
					sort : selectedSort.value,
				},
				current.signal,
			);

			products.value = result.products;
			total.value = result.total;

			if (
				!result.products.length &&
				result.total > 0 &&
				currentPage.value > totalPages.value
			) {
				setPage(totalPages.value, true);
			}
		} catch (error) {
			if (current.signal.aborted) return;
			Sentry.captureException(error);
			products.value = [];
			total.value = 0;
			errorMessage.value = 'loadFailed';
		} finally {
			if (controller === current) isLoading.value = false;
		}
	}

	watch(
		[selectedCategory, activeQuery, currentPage, selectedSort],
		() => {
			if (route.name === 'home') {
				loadProducts();
			}
		},
		{ immediate : true },
	);

	onMounted(async () => {
		try {
			categories.value = await productService.getCategories();
		} catch (error) {
			// Categories are optional: the product list still works without them.
			Sentry.captureException(error);
		}
	});

	onUnmounted(() => {
		controller?.abort();
	});

	return {
		products,
		categories,
		totalPages,
		isLoading,
		errorMessage,
		loadProducts,
	};
}
