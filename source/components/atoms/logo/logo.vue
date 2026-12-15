<script setup lang="ts">
interface Props {
    to?: string
};

const props = withDefaults(defineProps<Props>(), {
    to: '/',
});
</script>

<template>
  <RouterLink :to="props.to" class="logo" :aria-label="$i18n('brand', 'name')">
    <span class="logo__wordmark">
      <span class="logo__title">{{ $i18n('brand', 'name') }}</span>
    </span>
  </RouterLink>
</template>
