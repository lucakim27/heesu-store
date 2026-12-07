<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { productService } from '@/services/productService';
import type { Product } from '@/types/product';
import { getValidProductId } from '@/utils/product';
import { toProductDetails } from '@/utils/productMapper';

const route = useRoute();

const product = ref<Product | null>(null);
const isLoading = ref<boolean>(true);
const errorMessage = ref<string | null>(null);

const detailGroups = computed(
    () => (product.value ? toProductDetails(product.value) : [])
);

async function loadProduct(productId: string | string[] | undefined) {
	const normalizedProductId = getValidProductId(productId);
	product.value = null;
	isLoading.value = true;
	errorMessage.value = null;

	if (!normalizedProductId) {
		errorMessage.value = 'Product ID is missing.';
		isLoading.value = false;
		return;
	};

	try {
		product.value = await productService.getProductById(normalizedProductId);
		if (!product.value) {
			errorMessage.value = 'Product not found.';
		}
	} catch {
		errorMessage.value = 'Failed to load product details.';
	} finally {
		isLoading.value = false;
	};
};

// detects route.params.id change and runs the second parameter which is loadProduct with newId
watch(
	() => route.params.id,
	(newProductId) => {
		loadProduct(newProductId);
	},
	{ immediate: true } // runs when component is created too
);
</script>

<template>
	<section class="device-detail">
		<he-back-link to="/">← BACK TO INDEX</he-back-link>

		<div v-if="product">
			<he-product-header :code="product.code" :category="product.category" :name="product.name"
				:tagline="product.tagline" />

			<div class="device-detail__grid">
				<div class="device-detail__panel">
					<he-image-gallery :images="product.images" :alt="product.name" />
					<he-section-label label="OVERVIEW"></he-section-label>
					<p class="device-detail__description">{{ product.description }}</p>

					<he-section-label label="HIGHLIGHTS"></he-section-label>
					<he-accordion :items="product.highlights" />
				</div>

				<aside class="device-detail__sidebar">
					<he-section-label label="PRICING"></he-section-label>
					<p class="device-detail__spec-badge">{{ product.spec }}</p>
					<he-price-display :price="product.price" :discount-percentage="product.discountPercentage"/>
					<button type="button" class="device-detail__cta">ADD TO BAG</button>
				</aside>
			</div>

			<div class="device-detail__facts">
				<he-info-card 
                    v-for="group in detailGroups" 
                    :key="group.label" 
                    :label="group.label" 
                    :rows="group.rows"
					layout="split"
                    >
					<img v-if="group.image" class="device-detail__qr" :src="group.image" alt="QR code" />
				</he-info-card>
			</div>

			<he-review-list :reviews="product.reviews" />
		</div>
		<div v-else class="device-detail device-detail--empty">
			<he-status-panel 
                :loading="isLoading" 
                :error="errorMessage"
				loading-text="Loading the product..."
                :isRetryable="true"
                @retry="loadProduct(route.params.id)"
            ></he-status-panel>
		</div>
	</section>

</template>
