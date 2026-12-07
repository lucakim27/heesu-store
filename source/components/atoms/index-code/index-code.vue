<script setup lang="ts">
interface Props {
    code?: string;
};

const props = withDefaults(defineProps<Props>(), {
    code: '',
});
</script>

<template>
	<span class="index-code">[{{ props.code }}]</span>
</template>
