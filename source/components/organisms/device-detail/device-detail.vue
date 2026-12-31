<script setup lang="ts">
import { ref, computed, watch, inject } from 'vue';
import { useRoute } from 'vue-router';
import * as Sentry from '@sentry/vue';
import { productService } from '@/services/productService';
import type { Product } from '@/types/product';
import { getValidProductId } from '@/utils/product';
import { createLatestRequestGuard } from '@/utils/latestRequest';
import { toProductDetails } from '@/utils/productMapper';
import type { Translate } from '@/plugin/i18n';
import ReviewList from '@/components/organisms/review-list/review-list.vue';
import SimilarProducts from '@/components/organisms/similar-products/similar-products.vue';

const i18n = inject<Translate>('i18n')!;
const route = useRoute();

const product = ref<Product | null>(null);
const isLoading = ref<boolean>(true);
const errorMessage = ref<string | null>(null);
const startRequest = createLatestRequestGuard();

const detailGroups = computed(() =>
	product.value ? toProductDetails(product.value) : [],
);

async function loadProduct(productId: string | string[] | undefined) {
	const isLatestRequest = startRequest();
	const normalizedProductId = getValidProductId(productId);
	product.value = null;
	errorMessage.value = null;
	isLoading.value = true;

	if (!normalizedProductId) {
		errorMessage.value = 'missingId';
		isLoading.value = false;
		return;
	}

	try {
		const result = await productService.getProductById(normalizedProductId);
		if (!isLatestRequest()) return;
		product.value = result;
		if (!result) errorMessage.value = 'notFound';
	} catch (error) {
		Sentry.captureException(error);
		if (isLatestRequest()) errorMessage.value = 'loadFailed';
	} finally {
		if (isLatestRequest()) isLoading.value = false;
	}
}

watch(
	() => route.params.id,
	(newProductId) => loadProduct(newProductId),
	{ immediate : true },
);

const translatedProductHighlights = computed(() => {
	return product.value?.highlights.map((item) => ({
		...item,
		title : i18n('product', item.title),
	}));
});
</script>

<template>
	<section class="device-detail">
		<he-path-link
			:paths="['/', 'device/' + route.params.id]"
			:labels="['home', 'product']"
		/>

		<div v-if="product">
			<he-product-header
				:code="product.code"
				:category="product.category"
				:name="product.name"
				:tagline="product.tagline"
			/>

			<div class="device-detail__grid">
				<div class="device-detail__panel">
					<he-image-gallery
						:images="product.images"
						:alt="product.name"
					/>
					<he-section-label :label="$i18n('product', 'overview')" />
					<p class="device-detail__description">
						{{ product.description }}
					</p>

					<he-section-label :label="$i18n('product', 'highlights')" />
					<he-accordion :items="translatedProductHighlights ?? []" />
				</div>

				<aside class="device-detail__sidebar">
					<he-section-label
						:label="$i18n('product', 'groups.pricing')"
					/>
					<he-price-display
						:price="product.price"
						:discount-percentage="product.discountPercentage"
					/>
					<button type="button" class="device-detail__cta">
						{{ $i18n("product", "addToBag") }}
					</button>
				</aside>
			</div>

			<div class="device-detail__facts">
				<he-info-card
					v-for="group in detailGroups"
					:key="group.label"
					:label="$i18n('product', group.label)"
					:rows="group.rows"
					layout="split"
				>
					<img
						v-if="group.image"
						class="device-detail__qr"
						:src="group.image"
						:alt="$i18n('product', 'qrCode')"
						width="160"
						height="160"
						loading="lazy"
					/>
				</he-info-card>
			</div>

			<review-list :reviews="product.reviews" />

			<similar-products
				:key="product.id"
				:category="product.category"
				:product-id="product.id"
			>
			</similar-products>
		</div>

		<div v-else class="device-detail device-detail--empty">
			<he-status-panel
				:loading="isLoading"
				:error="errorMessage ? $i18n('product', errorMessage) : null"
				:loading-text="$i18n('product', 'loading')"
				:isRetryable="true"
				@retry="loadProduct(route.params.id)"
			>
			</he-status-panel>
		</div>
	</section>
</template>
