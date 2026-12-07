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
		<he-input-label 
			:for-id="inputId" 
			:label="label" 
		/>
		<he-search-input 
			:id="inputId" 
			:model-value="props.modelValue" 
			:placeholder="placeholder"
			@update:model-value="onChildUpdate" 
		/>
	</div>
</template>
