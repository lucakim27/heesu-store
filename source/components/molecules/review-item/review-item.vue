<script setup lang="ts">
import { formatDate, toStars } from '@/utils/normalization';
import type { ProductReview } from '@/types/product';

defineProps<{
	review: ProductReview;
}>();
</script>

<template>
	<article class="review-item">
		<p class="review-item__rating">{{ toStars(review.rating) }}</p>
		<p class="review-item__comment">{{ review.comment }}</p>
		<p class="review-item__meta">
			{{ review.reviewerName }} · {{ review.reviewerEmail }} · {{ formatDate(review.date) }}
		</p>
	</article>
</template>
