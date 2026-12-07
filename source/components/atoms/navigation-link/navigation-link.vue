<script setup lang="ts">
import type { LinkVariant } from '@/types/link';

interface Props {
    to: string;
    label: string;
    variant?: LinkVariant;
};

const props = withDefaults(defineProps<Props>(), {
    variant: 'header'
});
</script>

<template>
    <router-link 
        :to="to" 
        class="nav-link-item" 
        :class="`nav-link-item--${props.variant}`"
    >
        {{ label }}
    </router-link>
</template>
