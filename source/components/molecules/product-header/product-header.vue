<script setup lang="ts">
const props = defineProps<{
	code: string;
	category: string;
	name: string;
	tagline: string;
}>();
</script>

<template>
	<header class="product-header">
		<!-- <div class="product-header__meta">
			<he-index-code :code="code" />
			<he-category-tag :label="category" />
		</div> -->
		<h1 class="product-header__title">{{ name }}</h1>
		<p class="product-header__tagline">{{ tagline }}</p>
	</header>
</template>
