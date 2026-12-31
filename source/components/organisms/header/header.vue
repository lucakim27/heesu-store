<script setup lang="ts">
import { computed } from 'vue';
import { headerLinks } from '@/data/header';
import { useStore } from '@/store';
import HamburgerMenu from '@/components/organisms/hamburger-menu/hamburger-menu.vue';
import UserMenu from '@/components/organisms/user-menu/user-menu.vue';

const store = useStore();

const cartCount = computed<number>(
	() => store.getters['cart/totalQuantity']
);
</script>

<template>
	<header class="store-header">
		<he-logo to="/"/>
		<div class="store-header__actions">
			<nav class="store-header__nav" :aria-label="$i18n('nav', 'main')">
				<he-navigation-link
                    v-for="link in headerLinks"
                    :key="link.to"
                    :to="link.to"
                    :label="$i18n('nav', link.label)" />
			</nav>
			<router-link
				to="/cart"
				class="store-header__cart"
				:aria-label="`${$i18n('cart', 'title')}, ${$i18n('cart', 'items', { count: cartCount })}`">
				<span class="store-header__cart-wrap" aria-hidden="true">
					<svg class="store-header__cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
						<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2" />
					</svg>
					<span class="store-header__cart-text">{{ $i18n('cart', 'title') }}</span>
				<span v-if="cartCount > 0" class="store-header__cart-badge">{{ cartCount > 99 ? '99+' : cartCount }}</span>
				</span>
			</router-link>
			<hamburger-menu />
			<user-menu type="desktop" />
		</div>
	</header>
</template>
