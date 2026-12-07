<script setup lang="ts">
defineProps<{
    label: string;
}>();
</script>

<template>
  <span class="category-tag">{{ label }}</span>
</template>
