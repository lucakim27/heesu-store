<script setup lang="ts">
interface Props {
    to: string;
    label?: string;
};

const props = withDefaults(defineProps<Props>(), {
	label: '← BACK'
});
</script>

<template>
	<router-link :to="to" class="back-link">
		<slot>{{ props.label }}</slot>
	</router-link>
</template>
