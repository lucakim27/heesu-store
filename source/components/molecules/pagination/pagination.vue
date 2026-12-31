<script setup lang="ts">
import { NEIGHBOR_PAGE } from '@/constants/pagination';

const props = defineProps<{
	page: number;
	totalPages: number;
}>();

const emit = defineEmits<{
	(event: 'change', page: number): void;
}>();

function goTo(target: number) {
	if (target < 1 || target > props.totalPages || target === props.page) return;
	emit('change', target);
}
</script>

<template>
	<nav class="pagination" :aria-label="$i18n('pagination', 'label')">
		<button
            type="button"
            class="pagination__btn"
            :disabled="props.page <= 1"
            :aria-label="$i18n('pagination', 'previous')"
            @click="goTo(props.page - 1)">
			←
		</button>

		<button
            v-for="page in totalPages"
			v-show="page >= props.page - NEIGHBOR_PAGE && page <= props.page + NEIGHBOR_PAGE"
            :key="page"
            type="button"
            class="pagination__btn"
			:class="{ 'is-active': page === props.page }"
            :aria-current="page === props.page ? 'page' : undefined"
			@click="goTo(page)">
			{{ page }}
		</button>

		<button
            type="button"
            class="pagination__btn"
            :disabled="props.page >= props.totalPages"
			:aria-label="$i18n('pagination', 'next')"
			@click="goTo(props.page + 1)">
			→
		</button>
	</nav>
</template>
