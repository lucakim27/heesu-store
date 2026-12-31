import { createApp } from 'vue';
import App from './App.vue';
import GlobalComponents from '@/components';
import router from './router/index.ts';
import { store, storeKey } from '@/store';
import { i18nReady } from './i18n-init';
import i18n from './plugin/i18n';

const app = createApp(App);

app.use(store, storeKey);
app.use(router);
app.use(GlobalComponents);
app.use(i18n);

store.dispatch('auth/fetchUser');

document.addEventListener('visibilitychange', () => {
	if (document.visibilityState === 'visible' && store.getters['auth/isLoggedIn']) {
		store.dispatch('auth/fetchUser');
	}
});

i18nReady.finally(() => app.mount('#app'));
