import { createApp } from 'vue';
import App from './App.vue';
import GlobalComponents from '@/components';
import router from './router/index.ts';
import { store, storeKey } from '@/store';

const app = createApp(App);

app.use(store, storeKey);
app.use(router);
app.use(GlobalComponents);

store.dispatch('auth/fetchUser');

document.addEventListener('visibilitychange', () => {
	if (document.visibilityState === 'visible' && store.getters['auth/isLoggedIn']) {
		store.dispatch('auth/fetchUser');
	}
});

app.mount('#app');
