<script setup lang="ts">
interface Props {
    modelValue?: string;
    id?: string;
    placeholder?: string;
};

const props = withDefaults(defineProps<Props>(), {
    modelValue: '',
    id: '',
    placeholder: 'Red Lipstick'
});

const emit = defineEmits<{
	(event: 'update:modelValue', userInput: string): void;
}>();

function onInput(event: Event) {
	emit('update:modelValue', (event.target as HTMLInputElement).value);
};
</script>

<template>
	<input 
		:id="props.id" 
		type="text" 
		class="search-input" 
		:value="props.modelValue" 
		:placeholder="props.placeholder"
		@input="onInput">
</template>
