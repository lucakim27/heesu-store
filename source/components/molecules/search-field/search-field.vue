<script setup lang="ts">
interface Props {
    modelValue?: string;
    inputId: string;
    label: string;
    placeholder: string;
};

const props = withDefaults(defineProps<Props>(), {
    modelValue: ''
});

const emit = defineEmits<{
	(event: 'update:modelValue', value: string): void;
}>();

function onChildUpdate(value: string) {
	emit('update:modelValue', value);
}
</script>

<template>
	<div class="search-field">
		<svg class="search-field__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
			<circle cx="11" cy="11" r="7" />
			<path d="m20 20-4-4" />
		</svg>
		<he-search-input
			:id="inputId"
			:model-value="props.modelValue"
			:placeholder="placeholder"
			@update:model-value="onChildUpdate"
			:aria-label="label"
		/>
	</div>
</template>
