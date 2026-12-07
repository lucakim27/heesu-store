<script setup lang="ts">
interface Props {
    to?: string
};

const props = withDefaults(defineProps<Props>(), {
    to: '/',
});
</script>

<template>
  <RouterLink :to="props.to" class="logo" aria-label="Heesu Store">
    <span class="logo__wordmark">
      <span class="logo__title">Heesu Store</span>
    </span>
  </RouterLink>
</template>
