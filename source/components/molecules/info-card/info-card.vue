<script setup lang="ts">
import type { InfoRow } from '@/types/info-card';

defineProps<{
    label: string;
	rows: InfoRow[];
}>();
</script>

<template>
	<section class="info-card info-card--split">
		<he-section-label :label="label" />
		<dl class="info-card__list">
			<div v-for="row in rows" :key="row.label" class="info-card__row">
				<dt class="info-card__label">{{ row.label }}</dt>
				<dd class="info-card__value">{{ row.value }}</dd>
			</div>
		</dl>
		<slot /> <!-- for QR code -->
	</section>
</template>
