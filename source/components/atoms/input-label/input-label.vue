<script setup lang="ts">
interface Props {
    forId: string;
    label?: string;
};

const props = defineProps<Props>();
</script>

<template>
	<label :for="forId" class="input-label">
		<slot>{{ props.label ?? $i18n('products', 'searchLabel') }}</slot>
	</label>
</template>
