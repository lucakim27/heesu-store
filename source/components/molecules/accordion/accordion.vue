<script setup lang="ts">
import type { AccordionItem } from '@/types/accordion';

interface Props {
    items: AccordionItem[];
	groupName: string;
};

withDefaults(defineProps<Props>(), {
	groupName : ''
});
</script>

<template>
	<div class="accordion-wrapper">
		<details 
            v-for="(item, index) in items" 
            :key="index" 
            :name="groupName"
			class="accordion-item">

			<summary class="accordion-header">
				{{ item.title }}
			</summary>

			<div class="accordion-body">
				<slot :item="item" :index="index">
					<p>{{ item.content || $i18n('common', 'noDetails') }}</p>
				</slot>
			</div>
		</details>
	</div>
</template>
