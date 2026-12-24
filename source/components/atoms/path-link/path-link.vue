<script setup lang="ts">
interface Props {
    paths: string[];
    labels: string[];
};

defineProps<Props>();
</script>

<template>
	<nav class="path-link" aria-label="Breadcrumb">
		<ol class="path-link__list">
			<li v-for="(path, index) in paths" :key="path" class="path-link__item">
				<router-link v-if="index < paths.length - 1" :to="path" class="path-link__anchor">
					{{ labels[index] }}
				</router-link>
				<span v-else class="path-link__current" aria-current="page">{{ labels[index] }}</span>
			</li>
		</ol>
	</nav>
</template>
