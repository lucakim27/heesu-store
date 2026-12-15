<script setup lang="ts">
interface Props {
    loading?: boolean;
    error?: string | null;
    loadingText?: string;
    empty?: boolean;
    emptyText?: string;
    isRetryable?: boolean;
};

const props = withDefaults(defineProps<Props>(), {
    loading: false,
    error: null,
    loadingText: undefined,
    empty: false,
    emptyText: undefined,
    isRetryable: false
});

const emit = defineEmits<{
	(event: 'retry'): void;
}>();

function onClickRetry() {
    emit('retry');
};
</script>

<template>
	<div class="status-panel-wrapper">
		<div v-if="props.loading" class="status-panel status-panel--loading" role="status" aria-live="polite">
			<slot name="loading">
				<span class="status-panel__spinner" aria-hidden="true" />
				<span>{{ props.loadingText ?? $i18n('common', 'loading') }}</span>
			</slot>
		</div>

		<div v-else-if="props.error" class="status-panel status-panel--error" role="alert">
			<slot name="error">
                <p>{{ props.error }}</p> 
                <button 
                    v-if="props.isRetryable" 
                    class="status-panel__retry" 
                    @click="onClickRetry">
                    {{ $i18n('product', 'retry') }}
                </button>
            </slot>
        </div>

		<p v-else-if="props.empty" class="status-panel status-panel--empty">
			<slot name="empty">{{ props.emptyText ?? $i18n('common', 'noItems') }}</slot>
		</p>

		<slot v-else />
	</div>
</template>
