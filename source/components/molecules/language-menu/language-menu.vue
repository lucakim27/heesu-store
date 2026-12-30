<script setup lang="ts">
import i18next from 'i18next';
import { locale } from '@/i18n-init';

const languages = [
	{ code : 'en', label : 'English' },
	{ code : 'ko', label : '한국어' },
];

function setLocale(code: string) {
	i18next.changeLanguage(code);
	localStorage.setItem('locale', code);
}
</script>

<template>
	<div class="language-menu">
		<div class="language-menu__list">
			<button
				v-for="item in languages"
				:key="item.code"
				type="button"
				class="language-menu__item"
				:class="{ 'is-active': item.code === locale }"
				:aria-pressed="item.code === locale"
				:lang="item.code"
				@click="setLocale(item.code)"
			>
				{{ item.label }}
			</button>
		</div>
	</div>
</template>
