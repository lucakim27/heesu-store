<script setup lang="ts">
import { useProductsQuery } from '@/composables/useProductsQuery';
import { useProductList } from '@/composables/useProductList';
import { EAGER_IMAGE_COUNT } from '@/constants/pagination';
import ProductToolbar from '@/components/organisms/product-toolbar/product-toolbar.vue';
import ProductGrid from '@/components/organisms/product-grid/product-grid.vue';

const query = useProductsQuery();
const {
	searchInput,
	selectedCategory,
	activeQuery,
	currentPage,
	selectedSort,
	setCategory,
	setPage,
	setSort,
} = query;

const {
	products,
	categories,
	totalPages,
	isLoading,
	errorMessage,
	loadProducts,
} = useProductList(query);

function changePage(page: number) {
	setPage(page);
	window.scrollTo({ top : 0, behavior : 'smooth' });
}
</script>

<template>
	<main class="home-view">
		<section class="home">
			<product-toolbar
				v-model:search-input="searchInput"
				:categories="categories"
				:active-query="activeQuery"
				:selected-category="selectedCategory"
				:selected-sort="selectedSort"
				@set-category="setCategory"
				@set-sort="setSort"
			/>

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
	</main>
</template>
