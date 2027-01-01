<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { Category } from '@/types/product';

const props = defineProps<{
	categories: Category[];
	activeQuery: string;
	selectedCategory: string;
}>();

const emit = defineEmits<{
	(event: 'setCategory', category: string): void;
}>();

function setCategory(category: string) {
	emit('setCategory', category);
}

const list = ref<HTMLElement | null>(null);
const canScrollLeft = ref(false);
const canScrollRight = ref(false);

function updateArrows() {
	const element = list.value;
	if (!element) return;

	const maxScroll = element.scrollWidth - element.clientWidth;
	canScrollLeft.value = element.scrollLeft > 1;
	canScrollRight.value = element.scrollLeft < maxScroll - 1;
}

function scrollList(direction: -1 | 1) {
	const element = list.value;
	element?.scrollBy({ left : direction * element.clientWidth * 0.85 });
}

function onWheel(event: WheelEvent) {
	if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

	const canMove = event.deltaY < 0 ? canScrollLeft.value : canScrollRight.value;
	if (!canMove) return;

	event.preventDefault();
	const distance = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
	list.value?.scrollBy({ left : distance, behavior : 'instant' });
}

let observer: ResizeObserver | null = null;

onMounted(() => {
	observer = new ResizeObserver(updateArrows);
	if (list.value) observer.observe(list.value);
});

onBeforeUnmount(() => observer?.disconnect());

watch(() => props.categories, updateArrows, { flush : 'post' });
</script>
<template>
	<div class="category-filter-wrapper">
		<button
			v-show="canScrollLeft"
			type="button"
			class="category-filter__arrow category-filter__arrow--left"
			:aria-label="$i18n('products', 'scrollLeft')"
			@click="scrollList(-1)">
			<span aria-hidden="true">←</span>
		</button>

		<div
			ref="list"
			class="category-filter"
			role="group"
			:aria-label="$i18n('products', 'filter')"
			@scroll="updateArrows"
			@wheel="onWheel">
			<button
				type="button"
				class="category-filter__btn"
				:class="{ 'is-active': !selectedCategory && !activeQuery }"
				@click="setCategory('')">
				{{ $i18n('products', 'all') }}
			</button>
			<button
				v-for="category in categories"
				:key="category.slug"
				type="button"
				class="category-filter__btn"
				:class="{ 'is-active': selectedCategory === category.slug && !activeQuery }"
				@click="setCategory(category.slug)">
				{{ category.name }}
			</button>
		</div>

		<button
			v-show="canScrollRight"
			type="button"
			class="category-filter__arrow category-filter__arrow--right"
			:aria-label="$i18n('products', 'scrollRight')"
			@click="scrollList(1)">
			<span aria-hidden="true">→</span>
		</button>
	</div>
</template>
