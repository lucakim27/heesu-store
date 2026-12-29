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

const isSimilarLoading = ref<boolean>(false);
const similarError = ref<string | null>(null);
let currentLoadId = 0;

async function loadSimilarProducts(category: string, requestId = currentLoadId) {
	isSimilarLoading.value = true;
	similarError.value = null;

	try {
		const result = await productService.getProductsByCategory(category);
		if (requestId !== currentLoadId) return;
		categoryProducts.value = result;
	} catch {
		if (requestId === currentLoadId) similarError.value = 'loadFailed';
	} finally {
		if (requestId === currentLoadId) isSimilarLoading.value = false;
	};
};

async function loadProduct(productId: string | string[] | undefined) {
	currentLoadId = currentLoadId + 1;
	const requestId = currentLoadId;
	const normalizedProductId = getValidProductId(productId);
	product.value = null;
	categoryProducts.value = null;
	errorMessage.value = null;
	similarError.value = null;
	isSimilarLoading.value = false;
	isLoading.value = true;

	if (!normalizedProductId) {
		errorMessage.value = 'missingId';
		isLoading.value = false;
		return;
	};

	try {
		const result = await productService.getProductById(normalizedProductId);
		if (requestId !== currentLoadId) return;
		product.value = result;
		if (result) {
			loadSimilarProducts(result.category, requestId);
		} else {
			errorMessage.value = 'notFound';
		};
	} catch {
		if (requestId === currentLoadId) errorMessage.value = 'loadFailed';
	} finally {
		if (requestId === currentLoadId) isLoading.value = false;
	};
};

const similarProducts = computed(
	() => categoryProducts.value?.products?.filter((item) => item.id !== product.value?.id)
);

watch(
	() => route.params.id,
	(newProductId) => loadProduct(newProductId),
	{ immediate: true }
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
				<he-status-panel
					:loading="isSimilarLoading"
					:error="similarError ? $i18n('product', similarError) : null"
					:loading-text="$i18n('product', 'loading')"
					:empty="!similarProducts?.length"
					:is-retryable="true"
					@retry="loadSimilarProducts(product.category)"
				>
					<ul class="product-index__grid">
						<he-product-card
							v-for="item in similarProducts"
							:key="item.id"
							:product="item"
							:show-description="false"
							:show-item-cart="false"
						/>
					</ul>
				</he-status-panel>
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
