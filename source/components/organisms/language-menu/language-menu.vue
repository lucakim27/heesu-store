<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import i18next from 'i18next';
import { locale } from '@/i18n-init';

interface Props {
	type?: 'desktop' | 'mobile';
}

const props = withDefaults(defineProps<Props>(), {
	type: 'desktop'
});

const languages = [
	{ code: 'en', short: 'EN', label: 'English' },
	{ code: 'ko', short: 'KO', label: '한국어' },
];

const root = ref<HTMLElement | null>(null);
const trigger = ref<HTMLButtonElement | null>(null);
const isOpen = ref(false);

function close() {
	isOpen.value = false;
}

function setLocale(code: string) {
	i18next.changeLanguage(code);
	localStorage.setItem('locale', code);
	close();
}

function onDocumentClick(event: MouseEvent) {
	if (isOpen.value && !root.value?.contains(event.target as Node)) close();
}

function onKeydown(event: KeyboardEvent) {
	if (event.key === 'Escape' && isOpen.value) {
		close();
		trigger.value?.focus();
	}
}

onMounted(() => {
	document.addEventListener('click', onDocumentClick);
	document.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
	document.removeEventListener('click', onDocumentClick);
	document.removeEventListener('keydown', onKeydown);
});
</script>

<template>
	<div ref="root" class="language-menu" :class="`language-menu--${props.type}`">
		<button v-if="props.type === 'desktop'" ref="trigger" type="button" class="language-menu__trigger"
			:aria-expanded="isOpen" @click="isOpen = !isOpen">
			{{ languages.find((item) => item.code === locale)?.short }}
			<span aria-hidden="true">▾</span>
		</button>

		<div v-if="props.type === 'mobile' || isOpen" class="language-menu__list">
			<button v-for="item in languages" :key="item.code" type="button" class="language-menu__item"
				:class="{ 'is-active': item.code === locale }" :aria-pressed="item.code === locale"
				:lang="item.code" @click="setLocale(item.code)">
				{{ item.label }}
			</button>
		</div>
	</div>
</template>
