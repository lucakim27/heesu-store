import { createApp } from 'vue';
import App from './App.vue';
import GlobalComponents from '@/components';
import router from './router/index.ts';
import { store, storeKey } from '@/store';
import { i18nReady } from './i18n-init';
import i18n from './plugin/i18n';
import * as Sentry from '@sentry/vue';

const app = createApp(App);

Sentry.init({
	app,
	dsn : import.meta.env.VITE_SENTRY_DSN,
	enabled : import.meta.env.PROD,
});

app.use(store, storeKey);
app.use(router);
app.use(GlobalComponents);
app.use(i18n);

store.dispatch('auth/fetchUser');

document.addEventListener('visibilitychange', () => {
	if (
		document.visibilityState === 'visible' &&
		store.getters['auth/isLoggedIn']
	) {
		store.dispatch('auth/fetchUser');
	}
});

i18nReady.finally(() => app.mount('#app'));
