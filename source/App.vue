<script setup lang="ts">
import { onMounted } from 'vue';
import SiteHeader from '@/components/organisms/header/header.vue';
import SiteFooter from '@/components/organisms/footer/footer.vue';

declare global {
	interface Window {
		Tawk_API?: Record<string, unknown>
		Tawk_LoadStart?: Date
	}
}

function loadTawk() {
	if (document.getElementById('tawk-script')) return;

	window.Tawk_API = window.Tawk_API || {};
	window.Tawk_LoadStart = new Date();

	const script = document.createElement('script');
	script.id = 'tawk-script';
	script.async = true;
	script.src = 'https://embed.tawk.to/6b07a7b01875a53cb0205d06/1k8aue2l4';
	script.charset = 'UTF-8';
	script.setAttribute('crossorigin', '*');

	document.head.appendChild(script);
}

function loadWhenIdle() {
	if ('requestIdleCallback' in window) {
		window.requestIdleCallback(loadTawk, { timeout : 5000 });
	} else {
		setTimeout(loadTawk, 2000);
	}
}

onMounted(() => {
	if (document.readyState === 'complete') {
		loadWhenIdle();
	} else {
		window.addEventListener('load', loadWhenIdle, { once : true });
	}
});
</script>

<template>
	<div class="app-shell">
		<site-header />
		<div class="app-shell__content">
			<RouterView />
		</div>
		<site-footer />
		<he-toast />
	</div>
</template>

<style lang="scss">
@import '@/scss/index.scss';
@import '@/components/components.scss';
</style>
