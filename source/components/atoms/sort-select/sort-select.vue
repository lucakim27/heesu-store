<script setup lang="ts">
import type { ProductSort } from '@/types/product';

interface Props {
	modelValue: ProductSort;
	options: { value: ProductSort; label: string }[];
	label: string;
}

defineProps<Props>();

const emit = defineEmits<{
	(event: 'update:modelValue', value: ProductSort): void;
}>();

function onChange(event: Event) {
	emit('update:modelValue', (event.target as HTMLSelectElement).value as ProductSort);
}
</script>

<template>
	<div class="sort-select">
		<select class="sort-select__input" :value="modelValue" :aria-label="label" @change="onChange">
			<option v-for="option in options" :key="option.value" :value="option.value">
				{{ option.label }}
			</option>
		</select>
		<svg class="sort-select__arrow" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
			<path d="M1 1.5 6 6.5 11 1.5" />
		</svg>
	</div>
</template>
