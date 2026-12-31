<script setup lang="ts">
import { toastMessage } from '@/composables/useToast';
</script>

<template>
	<Teleport to="body">
		<div class="toast" role="status">
			<Transition name="toast-slide">
				<p v-if="toastMessage" class="toast__message">
					<span class="toast__icon" aria-hidden="true">✓</span>
					{{ toastMessage }}
				</p>
			</Transition>
		</div>
	</Teleport>
</template>
