<script setup lang="ts">
import { computed } from 'vue';
import { useStore } from '@/store';
import type { CartItem } from '@/types/cart';

const store = useStore();

const items = computed<CartItem[]>(
	() => store.state.cart?.items ?? []
);

const total = computed(
	() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
);
</script>

<template>
	<main class="cart-view">
	<section class="cart-list">
		<h1 class="cart-list__title">{{ $i18n('cart', 'title') }}</h1>

		<p v-if="!items.length">{{ $i18n('cart', 'empty') }}</p>

		<template v-else>
			<ul class="cart-list__items">
				<li v-for="item in items" :key="item.id" class="cart-list__item">
					<router-link
						:to="`/device/${item.id}`"
						class="cart-list__name">
						{{ item.name }}
					</router-link>
					<span>{{ item.quantity }} × ${{ item.price.toFixed(2) }}</span>
				</li>
			</ul>

			<p class="cart-list__total">
				<span>{{ $i18n('cart', 'total') }}</span>
				<span>${{ total }}</span>
			</p>
		</template>
	</section>
	</main>
</template>
