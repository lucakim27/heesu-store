<script setup lang="ts">
import type { Product } from '@/types/product';

const props = defineProps<{
	products: Product[];
	isLoading?: boolean;
	activeQuery?: string;
	errorMessage?: string | null;
	showItemCart?: boolean;
	eagerCount?: number;
}>();
</script>
<template>
	<ul v-if="!isLoading && !errorMessage" class="product-grid">
		<he-product-card
			v-for="(product, index) in products"
			:key="product.id"
			:product="product"
			:eager="index < (props.eagerCount ?? 0)"
			:priority="index === 0 && (props.eagerCount ?? 0) > 0"
			:show-description="Boolean(activeQuery)"
			:show-item-cart="props.showItemCart"/>
	</ul>
</template>
