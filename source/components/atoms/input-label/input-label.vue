<script setup lang="ts">
interface Props {
    forId: string;
    label?: string;
};

const props = withDefaults(defineProps<Props>(), {
    label: 'Search:'
});
</script>

<template>
	<label :for="forId" class="input-label">
		<slot>{{ props.label }}</slot>
	</label>
</template>
