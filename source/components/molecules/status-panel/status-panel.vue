<script setup lang="ts">
interface Props {
    loading?: boolean;
    error?: string | null;
    loadingText?: string;
    empty?: boolean;
    emptyText?: string;
}

const props = withDefaults(defineProps<Props>(), {
    loading: false,
    error: null,
    loadingText: 'Loading...',
    empty: false,
    emptyText: 'No items found.'
});
</script>

<template>
	<div class="status-panel-wrapper">
		<div v-if="props.loading" class="status-panel status-panel--loading" role="status" aria-live="polite">
			<slot name="loading">
				<span class="status-panel__spinner" aria-hidden="true" />
				<span>{{ props.loadingText }}</span>
			</slot>
		</div>

		<p v-else-if="props.error" class="status-panel status-panel--error" role="alert">
			<slot name="error">{{ props.error }}</slot>
		</p>

		<p v-else-if="props.empty" class="status-panel status-panel--empty">
			<slot name="empty">{{ props.emptyText }}</slot>
		</p>

		<slot v-else />
	</div>
</template>
