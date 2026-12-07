<script setup lang="ts">
interface Props {
    label?: string;
};

const props = withDefaults(defineProps<Props>(), {
    label: '',
});
</script>

<template>
	<p class="section-label">{{ props.label }}</p>
</template>
