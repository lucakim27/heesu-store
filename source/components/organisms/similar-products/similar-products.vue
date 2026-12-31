<script setup lang="ts">
import { productService } from '@/services/productService';
import type { Product } from '@/types/product';
import { ref, onMounted } from 'vue';
import * as Sentry from '@sentry/vue';
import ProductGrid from '@/components/organisms/product-grid/product-grid.vue';

const props = defineProps<{
	category: string;
	productId: string;
}>();

const products = ref<Product[]>([]);
const isLoading = ref<boolean>(false);
const similarError = ref<string | null>(null);

async function loadSimilarProducts() {
	isLoading.value = true;
	similarError.value = null;

	try {
		const result = await productService.getProductsByCategory(
			props.category,
		);
		products.value = result.products.filter(
			(product) => product.id !== props.productId,
		);
	} catch (error) {
		Sentry.captureException(error);
		similarError.value = 'loadFailed';
	} finally {
		isLoading.value = false;
	}
}

onMounted(loadSimilarProducts);
</script>

<template>
	<div class="similar-products">
		<he-section-label
			:label="
				$i18n('product', 'similarProducts', { count: products.length })
			"
		/>

		<he-status-panel
			:loading="isLoading"
			:error="similarError ? $i18n('product', similarError) : null"
			:loading-text="$i18n('product', 'loading')"
			:empty="!products.length"
			:is-retryable="true"
			@retry="loadSimilarProducts"
		/>

		<product-grid :products="products" />
	</div>
</template>
