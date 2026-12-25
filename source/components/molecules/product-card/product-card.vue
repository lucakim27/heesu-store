<script setup lang="ts">
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import type { Product } from '@/types/product';

const props = defineProps<{
    product: Product
    showDescription: boolean
}>();

const thumbnail = computed(
    () => props.product.images[0] ?? ''
);

const hasDiscount = computed(
    () => (props.product.discountPercentage ?? 0) > 0
);

const discountedPrice = computed(() => {
  const discount = props.product.discountPercentage ?? 0;
  return (props.product.price * (1 - discount / 100)).toFixed(2);
});

const isLowStock = computed(
    () => props.product.availabilityStatus !== 'In Stock'
);
</script>

<template>
  <li class="product-card">
    <router-link :to="`/device/${product.id}`" class="product-card__link">
      <div v-if="thumbnail" class="product-card__image-wrapper">
        <img :src="thumbnail" :alt="product.name" class="product-card__image" loading="lazy" />
      </div>

      <div class="product-card__body">
        <h2 class="product-card__name">{{ product.name }} - {{ product.spec }}</h2>

        <p v-if="showDescription && product.description" class="product-card__description">
          {{ product.description }}
        </p>
      </div>

      <div class="product-card__footer">
        <span class="product-card__price">
          <template v-if="hasDiscount">
            ${{ discountedPrice }}
            <!-- <s class="product-card__price-old">${{ product.price }}</s> -->
          </template>
          <template v-else>${{ product.price }}</template>
        </span>

        <span v-if="product.rating" class="product-card__meta">
          <span class="product-card__stars" role="img" :aria-label="$i18n('product', 'ratingLabel', { rating: product.rating })">
            <span class="product-card__stars-empty">
              <svg v-for="star in 5" :key="star" class="product-card__star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" />
              </svg>
            </span>
            <span class="product-card__stars-filled" :style="{ width: `${(product.rating / 5) * 100}%` }">
              <svg v-for="star in 5" :key="star" class="product-card__star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" />
              </svg>
            </span>
          </span>
          <span aria-hidden="true">{{ product.rating }}</span>
        </span>
      </div>
    </router-link>
  </li>
</template>
