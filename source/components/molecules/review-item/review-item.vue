<script setup lang="ts">
import { formatDate, toStars } from '@/utils/normalization';
import type { ProductReview } from '@/types/product';
import { locale } from '@/i18n-init';
import { hideReviewerName } from '@/utils/formatters';

const props = defineProps<{
	review: ProductReview;
}>();
</script>

<template>
	<article class="review-item">
		<p class="review-item__rating">{{ toStars(review.rating) }}</p>
		<p class="review-item__comment">{{ review.comment }}</p>
		<p class="review-item__meta">
			{{ hideReviewerName(review.reviewerName) }} · {{ formatDate(review.date, locale) }}
		</p>
	</article>
</template>
