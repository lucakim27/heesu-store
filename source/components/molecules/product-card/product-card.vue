<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import type { CartItem } from '@/types/cart';
import type { Product } from '@/types/product';

const props = defineProps<{
    product: Product
    showDescription: boolean
	showItemCart?: boolean
	eager?: boolean
	priority?: boolean
	quantityInCart?: number
}>();

const emit = defineEmits<{
	'add-to-cart': [item: CartItem]
}>();

const thumbnail = computed(
	() => props.product.thumbnail ?? ''
);

const hasDiscount = computed(
	() => (props.product.discountPercentage ?? 0) > 0
);

const discountedPrice = computed(() => {
	const discount = props.product.discountPercentage ?? 0;
	return (props.product.price * (1 - discount / 100)).toFixed(2);
});

const remaining = computed<number>(
	() => Math.max(0, props.product.stock - (props.quantityInCart ?? 0))
);

const quantity = ref(1);
const justAdded = ref(false);
let timer: ReturnType<typeof setTimeout>;

const buttonLabel = computed(() => {
	if (justAdded.value) return 'added';
	if (props.product.stock <= 0) return 'outOfStock';
	if (remaining.value === 0) return 'maxInCart';
	return 'add';
});

function addToCart() {
	emit('add-to-cart', {
		id : props.product.id,
		name : props.product.name,
		price : Number(discountedPrice.value),
		quantity : Math.min(quantity.value, remaining.value)
	});

	quantity.value = 1;
	justAdded.value = true;
	clearTimeout(timer);
	timer = setTimeout(() => { justAdded.value = false; }, 2000);
};

onUnmounted(
	() => clearTimeout(timer)
);
</script>

<template>
  <li class="product-card">
    <router-link :to="`/device/${product.id}`" class="product-card__link">
      <div v-if="thumbnail" class="product-card__image-wrapper">
        <img
			:src="thumbnail"
			:alt="product.name"
			class="product-card__image"
			width="300"
			height="300"
			:loading="eager ? 'eager' : 'lazy'"
			:fetchpriority="priority ? 'high' : 'auto'" />
      </div>

      <div class="product-card__body">
        <h2 class="product-card__name">{{ product.name }} - {{ product.spec }}</h2>

        <p v-if="showDescription && product.description" class="product-card__description">
          {{ product.description }}
        </p>
      </div>

      <div class="product-card__footer">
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

    <div class="product-card__bottom">
      <span class="product-card__price">
        ${{ hasDiscount ? discountedPrice : product.price }}
      </span>

      <div class="product-card__buy" v-if="showItemCart">
        <span v-if="remaining === 0" class="product-card__stock">{{ $i18n('cart', buttonLabel) }}</span>
        <he-quantity-selector
          v-if="remaining > 0"
          v-model="quantity"
          :max="remaining"
          :label="$i18n('cart', 'quantity')"
          :decrease-label="$i18n('cart', 'decrease')"
          :increase-label="$i18n('cart', 'increase')"
        />
        <button type="button" class="product-card__add" :disabled="remaining === 0"
          :aria-label="`${$i18n('cart', buttonLabel)}: ${product.name}`" @click="addToCart">
          <span v-if="justAdded" aria-hidden="true">✓</span>
          <svg v-else class="product-card__add-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
        </button>
      </div>

      <span class="product-card__status" aria-live="polite">{{ justAdded ? $i18n('cart', 'added') : '' }}</span>
    </div>
  </li>
</template>
