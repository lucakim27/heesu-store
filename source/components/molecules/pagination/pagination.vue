<script setup lang="ts">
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
            @click="goTo(props.page - 1)">
			{{ $i18n('pagination', 'prev') }}
		</button>

		<button 
            v-for="page in totalPages" 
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
			@click="goTo(props.page + 1)">
			{{ $i18n('pagination', 'next') }}
		</button>
	</nav>
</template>
