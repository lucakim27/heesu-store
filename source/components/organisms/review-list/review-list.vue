<script setup lang="ts">
import type { ProductReview } from '@/types/product';

const props = defineProps<{
	reviews: ProductReview[];
}>();
</script>

<template>
	<section v-if="props.reviews.length" class="review-list">
		<he-section-label :label="$i18n('product', 'reviewsTitle', { count: props.reviews.length })" />

		<ul class="review-list__items">
			<li v-for="(review, index) in props.reviews" :key="index">
				<he-review-item :review="review" />
			</li>
		</ul>
	</section>
</template>
