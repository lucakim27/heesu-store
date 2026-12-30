import { type App } from 'vue';
import { locale } from '@/i18n-init';

export type Translate = (context: string, key: string, variables?: Record<string, unknown>) => string;

declare module 'vue' {
	interface ComponentCustomProperties {
		$i18n: Translate;
	}
};

export const translate: Translate = (context, key, variables) => {

	void locale.value;

	const i18next = window.i18next;

	if (i18next === undefined) {
		return `${context}.${key}`;
	}

	if (context) {
		key = `${context}.${key}`;
	}

	let opts = {};
	if (variables) {
		opts = {
			...variables
		};
	}

	return i18next.t(key, opts);
};

export default {
	install(app: App) {
		app.config.globalProperties.$i18n = translate;
		app.provide('i18n', translate);
	}
};
