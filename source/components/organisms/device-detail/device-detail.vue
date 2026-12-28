<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { productService } from '@/services/productService';
import type { Product, ProductsPage } from '@/types/product';
import { getValidProductId } from '@/utils/product';
import { toProductDetails } from '@/utils/productMapper';
import { locale } from '@/i18n-init';

const route = useRoute();

const product = ref<Product | null>(null);
const isLoading = ref<boolean>(true);
const errorMessage = ref<string | null>(null);
const categoryProducts = ref<ProductsPage | null>(null);

const detailGroups = computed(
    () => (product.value ? toProductDetails(product.value, locale.value) : [])
);

async function loadProduct(productId: string | string[] | undefined) {
	const normalizedProductId = getValidProductId(productId);
	product.value = null;
	isLoading.value = true;
	errorMessage.value = null;
	categoryProducts.value = null;

	if (!normalizedProductId) {
		errorMessage.value = 'missingId';
		isLoading.value = false;
		return;
	};

	try {
		product.value = await productService.getProductById(normalizedProductId);
		categoryProducts.value = await productService.getProductsByCategory(product.value?.category);
		console.log(categoryProducts.value)
		if (!product.value) {
			errorMessage.value = 'notFound';
		};
	} catch {
		errorMessage.value = 'loadFailed';
	} finally {
		isLoading.value = false;
	};
};

const similarProducts = computed(
	() => categoryProducts.value?.products?.filter((item) => item.id !== product.value?.id)
);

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
		<he-path-link :paths="['/', 'device/' + route.params.id]" :labels="['home', 'product']"></he-path-link>

		<div v-if="product">
			<he-product-header :code="product.code" :category="product.category" :name="product.name"
				:tagline="product.tagline" />

			<div class="device-detail__grid">
				<div class="device-detail__panel">
					<he-image-gallery :images="product.images" :alt="product.name" />
					<he-section-label :label="$i18n('product', 'overview')"></he-section-label>
					<p class="device-detail__description">{{ product.description }}</p>

					<he-section-label :label="$i18n('product', 'highlights')"></he-section-label>
					<he-accordion :items="product.highlights.map((item) => ({ ...item, title: $i18n('product', item.title) }))" />
				</div>

				<aside class="device-detail__sidebar">
					<he-section-label :label="$i18n('product', 'groups.pricing')"></he-section-label>
					<!-- <p class="device-detail__spec-badge">{{ product.spec }}</p> -->
					<he-price-display :price="product.price" :discount-percentage="product.discountPercentage"/>
					<button type="button" class="device-detail__cta">{{ $i18n('product', 'addToBag') }}</button>
				</aside>
			</div>

			<div class="device-detail__facts">
				<he-info-card
                    v-for="group in detailGroups"
                    :key="group.label"
                    :label="$i18n('product', group.label)"
                    :rows="group.rows.map((row) => ({ label: $i18n('product', row.label), value: row.value }))"
					layout="split"
                    >
					<img v-if="group.image" class="device-detail__qr" :src="group.image" :alt="$i18n('product', 'qrCode')" />
				</he-info-card>
			</div>

			<he-review-list :reviews="product.reviews" />

			<div class="device-detail__similar_products">
				<he-section-label :label="$i18n('product', 'similarProducts', { count: similarProducts?.length ?? 0 })"></he-section-label>
				<ul v-if="!isLoading && !errorMessage" class="product-index__grid">
					<he-product-card
						v-for="item in similarProducts"
						:key="item.id"
						:product="item"
						:show-description="false"
						:show-item-cart="false"
					/>
				</ul>
			</div>

		</div>
		<div v-else class="device-detail device-detail--empty">
			<he-status-panel
                :loading="isLoading"
                :error="errorMessage ? $i18n('product', errorMessage) : null"
				:loading-text="$i18n('product', 'loading')"
                :isRetryable="true"
                @retry="loadProduct(route.params.id)"
            ></he-status-panel>
		</div>
	</section>

</template>
