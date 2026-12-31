<script setup lang="ts">
import { ref, computed, watch, inject, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import * as Sentry from '@sentry/vue';
import type { Product, Category, ProductSort } from '@/types/product';
import { productService } from '@/services/productService';
import { useProductsQuery } from '@/composables/useProductsQuery';
import { PAGE_SIZE, EAGER_IMAGE_COUNT } from '@/constants/pagination';
import ProductGrid from '@/components/organisms/product-grid/product-grid.vue';

const route = useRoute();
const translate = inject<(context: string, key: string) => string>('i18n')!;

const sortOptions = computed<{ value: ProductSort; label: string }[]>(() => [
	{ value : '', label : translate('products', 'sortDefault') },
	{ value : 'price-asc', label : translate('products', 'sortPriceLow') },
	{ value : 'price-desc', label : translate('products', 'sortPriceHigh') },
	{ value : 'rating-desc', label : translate('products', 'sortRating') },
	{ value : 'rating-asc', label : translate('products', 'sortRatingLow') },
]);

const {
	searchInput,
	selectedCategory,
	activeQuery,
	currentPage,
	selectedSort,
	setCategory,
	setPage,
	setSort,
} = useProductsQuery();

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

function changePage(page: number) {
	setPage(page);
	window.scrollTo({ top : 0, behavior : 'smooth' });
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
</script>

<template>
	<section class="product-index">
		<header class="product-index__header">
			<div>
				<h1 class="product-index__title">
					{{ $i18n("products", "title") }}
				</h1>
			</div>

			<div class="product-index__search-filter">
				<div class="product-index__controls">
					<he-sort-select
						:model-value="selectedSort"
						:label="$i18n('products', 'sort')"
						:options="sortOptions"
						@update:model-value="setSort"
					/>

					<he-search-field
						v-model="searchInput"
						:placeholder="$i18n('products', 'searchPlaceholder')"
						:label="$i18n('products', 'searchLabel')"
						inputId="product-search"
					/>
				</div>

				<he-category-filter
					:categories="categories"
					:activeQuery="activeQuery"
					:selectedCategory="selectedCategory"
					@set-category="setCategory"
				>
				</he-category-filter>
			</div>
		</header>

		<he-status-panel
			:loading="isLoading"
			:error="errorMessage ? $i18n('products', errorMessage) : null"
			:loading-text="$i18n('products', 'loading')"
			:empty="!products.length"
			:empty-text="$i18n('products', 'empty')"
			:isRetryable="true"
			@retry="loadProducts"
		/>

		<product-grid
			:products="products"
			:isLoading="isLoading"
			:errorMessage="errorMessage"
			:activeQuery="activeQuery"
			:showItemCart="true"
			:eager-count="EAGER_IMAGE_COUNT"
		/>

		<he-pagination
			v-if="totalPages > 1 && !errorMessage"
			:page="currentPage"
			:total-pages="totalPages"
			@change="changePage"
		/>
	</section>
</template>
