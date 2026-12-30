<script setup lang="ts">
import type { Category } from '@/types/product';

const props = defineProps<{
	categories: Category[];
	activeQuery: string;
	selectedCategory: string;
}>();

const emit = defineEmits<{
	(event: 'setCategory', category: string): void;
}>();

function setCategory(category: string) {
	emit('setCategory', category);
}
</script>
<template>
	<div class="category-filter" role="group" :aria-label="$i18n('products', 'filter')">
		<button
			type="button"
			class="category-filter__btn"
			:class="{ 'is-active': !selectedCategory && !activeQuery }"
			@click="setCategory('')">
			{{ $i18n('products', 'all') }}
		</button>
		<button
			v-for="category in categories"
			:key="category.slug"
			type="button"
			class="category-filter__btn"
			:class="{ 'is-active': selectedCategory === category.slug && !activeQuery }"
			@click="setCategory(category.slug)">
			{{ category.name }}
		</button>
	</div>
</template>
