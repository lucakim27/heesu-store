<script setup lang="ts">
import { computed, inject } from 'vue';
import type { Category, ProductSort } from '@/types/product';

defineProps<{
	categories: Category[];
	activeQuery: string;
	selectedCategory: string;
	selectedSort: ProductSort;
	searchInput: string;
}>();

const emit = defineEmits<{
	(event: 'setCategory', category: string): void;
	(event: 'setSort', sort: ProductSort): void;
	(event: 'update:searchInput', value: string): void;
}>();

const translate = inject<(context: string, key: string) => string>('i18n')!;

const sortOptions = computed<{ value: ProductSort; label: string }[]>(() => [
	{ value : '', label : translate('products', 'sortDefault') },
	{ value : 'price-asc', label : translate('products', 'sortPriceLow') },
	{ value : 'price-desc', label : translate('products', 'sortPriceHigh') },
	{ value : 'rating-desc', label : translate('products', 'sortRating') },
	{ value : 'rating-asc', label : translate('products', 'sortRatingLow') },
]);
</script>

<template>
	<header class="product-toolbar">
		<div>
			<h1 class="product-toolbar__title">
				{{ $i18n("products", "title") }}
			</h1>
		</div>

		<div class="product-toolbar__search-filter">
			<div class="product-toolbar__controls">
				<he-sort-select
					:model-value="selectedSort"
					:label="$i18n('products', 'sort')"
					:options="sortOptions"
					@update:model-value="emit('setSort', $event)"
				/>

				<he-search-field
					:model-value="searchInput"
					:placeholder="$i18n('products', 'searchPlaceholder')"
					:label="$i18n('products', 'searchLabel')"
					inputId="product-search"
					@update:model-value="emit('update:searchInput', $event)"
				/>
			</div>

			<he-category-filter
				:categories="categories"
				:activeQuery="activeQuery"
				:selectedCategory="selectedCategory"
				@set-category="emit('setCategory', $event)"
			/>
		</div>
	</header>
</template>
