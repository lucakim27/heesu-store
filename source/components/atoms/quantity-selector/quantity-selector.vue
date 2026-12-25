<script setup lang="ts">
interface Props {
	modelValue: number;
	max: number;
	label: string;
	decreaseLabel: string;
	increaseLabel: string;
}

defineProps<Props>();

const emit = defineEmits<{
	(event: 'update:modelValue', value: number): void;
}>();
</script>

<template>
	<div class="quantity-selector" role="group" :aria-label="label">
		<button type="button" class="quantity-selector__btn" :aria-label="decreaseLabel" :disabled="modelValue <= 1"
			@click="emit('update:modelValue', modelValue - 1)">
			−
		</button>
		<span class="quantity-selector__value" aria-live="polite">{{ modelValue }}</span>
		<button type="button" class="quantity-selector__btn" :aria-label="increaseLabel" :disabled="modelValue >= max"
			@click="emit('update:modelValue', modelValue + 1)">
			+
		</button>
	</div>
</template>
