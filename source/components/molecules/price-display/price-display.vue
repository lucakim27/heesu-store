<script setup lang="ts">
import { computed } from 'vue';
import { getDiscountedPrice } from '@/utils/normalization';

interface Props {
    price: number;
	discountPercentage?: number;
}

const props = withDefaults(defineProps<Props>(), {
	discountPercentage : 0
});

const discountedPrice = computed(() =>
	getDiscountedPrice(props.price, props.discountPercentage)
);
</script>

<template>
	<div class="price-display">
        <p class="price-display__price">${{ props.price }}</p>
        <p v-if="discountedPrice" class="price-display__discount">
            -{{ props.discountPercentage }}% · {{ $i18n('product', 'now', { price: discountedPrice }) }}
        </p>
	</div>
</template>
