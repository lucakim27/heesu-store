<script setup lang="ts">
import { headerLinks } from '@/data/header';
</script>

<template>
	<header class="store-header">
		<he-logo to="/"/>
		<div class="store-header__actions">
			<nav class="store-header__nav" aria-label="Main Navigation">
				<he-navigation-link 
                    v-for="link in headerLinks" 
                    :key="link.to" 
                    :to="link.to" 
                    :label="link.label" />
			</nav>
			<he-hamburger-menu></he-hamburger-menu>
			<he-user-menu type="desktop" />
		</div>
	</header>
</template>
