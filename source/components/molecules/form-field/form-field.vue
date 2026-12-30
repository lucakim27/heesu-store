<script setup lang="ts">
interface Props {
	forId: string;
	label: string;
	message?: string;
	isError?: boolean;
};

const props = withDefaults(defineProps<Props>(), {
	message : undefined,
	isError : false
});
</script>

<template>
	<div class="form-field">
		<he-input-label :for-id="props.forId" :label="props.label" class="form-field__label" />
		<slot />
		<p v-if="props.message" class="form-field__message" :class="{ 'is-error': props.isError }">{{ props.message }}</p>
	</div>
</template>
