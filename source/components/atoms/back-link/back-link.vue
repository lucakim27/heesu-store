<script setup lang="ts">
interface Props {
    to: string;
    label?: string;
};

const props = defineProps<Props>();
</script>

<template>
	<router-link :to="to" class="back-link">
		<slot>{{ props.label ?? $i18n('common', 'back') }}</slot>
	</router-link>
</template>
