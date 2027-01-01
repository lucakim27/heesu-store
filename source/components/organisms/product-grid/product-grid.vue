<script setup lang="ts">
import { useStore } from '@/store';
import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

const props = defineProps<{
	products: Product[];
	isLoading?: boolean;
	activeQuery?: string;
	errorMessage?: string | null;
	showItemCart?: boolean;
	eagerCount?: number;
}>();

const store = useStore();

function addToCart(item: CartItem) {
	store.commit('cart/ADD_ITEM', item);
}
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
			:show-item-cart="props.showItemCart"
			:quantity-in-cart="store.getters['cart/quantityOf'](product.id)"
			@add-to-cart="addToCart"/>
	</ul>
</template>
