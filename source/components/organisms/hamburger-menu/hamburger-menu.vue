<script setup lang="ts">
import { ref } from 'vue';
import FullscreenMenu from '@/components/organisms/fullscreen-menu/fullscreen-menu.vue';

const isMenuOpen = ref<boolean>(false);

function toggleMenu() { 
	isMenuOpen.value = !isMenuOpen.value; 
};

function closeMenu() { 
	isMenuOpen.value = false; 
};
</script>

<template>
	<div class="hamburger-menu">
		<button 
            type="button" 
            class="hamburger" 
            :aria-label="$i18n('nav', 'toggleMenu')" 
            :aria-expanded="isMenuOpen"
			@click="toggleMenu">
			<span></span>
			<span></span>
			<span></span>
		</button>

		<fullscreen-menu :is-open="isMenuOpen" @close="closeMenu" />
	</div>
</template>
