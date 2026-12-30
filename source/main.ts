import { createApp } from 'vue';
import App from './App.vue';
import GlobalComponents from '@/components';
import router from './router/index.ts';
import { store, storeKey } from '@/store';
import './i18n-init';
import i18n from './plugin/i18n';
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';
import ToastService from 'primevue/toastservice';

const app = createApp(App);

app.use(store, storeKey);
app.use(router);
app.use(GlobalComponents);
app.use(i18n);
app.use(PrimeVue, { theme : { preset : Aura } });
app.use(ToastService);

store.dispatch('auth/fetchUser');

document.addEventListener('visibilitychange', () => {
	if (document.visibilityState === 'visible' && store.getters['auth/isLoggedIn']) {
		store.dispatch('auth/fetchUser');
	}
});

app.mount('#app');
