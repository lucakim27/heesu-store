<script setup lang="ts">
import { headerLinks } from '@/data/header';
import LanguageMenu from '@/components/organisms/language-menu/language-menu.vue';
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
			<LanguageMenu type="desktop" />
			<he-hamburger-menu></he-hamburger-menu>
			<he-user-menu type="desktop" />
		</div>
	</header>
</template>
