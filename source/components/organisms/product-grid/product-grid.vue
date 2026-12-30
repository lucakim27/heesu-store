<script setup lang="ts">
import type { Product } from '@/types/product';

const props = defineProps<{
	products: Product[];
	isLoading?: boolean;
	activeQuery?: string;
	errorMessage?: string | null;
	showItemCart?: boolean;
}>();
</script>
<template>
	<ul v-if="!isLoading && !errorMessage" class="product-grid">
		<he-product-card
			v-for="product in products"
			:key="product.id"
			:product="product"
			:show-description="Boolean(activeQuery)"
			:show-item-cart="props.showItemCart"/>
	</ul>
</template>
