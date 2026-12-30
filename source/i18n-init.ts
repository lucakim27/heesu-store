import { ref } from 'vue';
import i18next, { type i18n } from 'i18next';
import en from '@/locales/languages/en/app.json';
import enDev from '@/locales/languages/en_dev/app.json';
import ko from '@/locales/languages/ko/app.json';

const SUPPORTED = ['en', 'ko'];
const saved = localStorage.getItem('locale') ?? 'en';
const lng = SUPPORTED.includes(saved) ? saved : 'en';
export const locale = ref(lng);

declare global {
	interface Window {
		i18next?: i18n;
	}
}

function initializeI18next() {
	i18next.on('languageChanged', (next) => {
		locale.value = next;
		document.documentElement.lang = next;
	});

	i18next
		.init({
			lng : lng,
			debug : false, // enable to see logs
			load : 'currentOnly',
			fallbackLng : ['en_dev'],
			initAsync : false,
			interpolation : {
				escapeValue : false
			},
			resources : {
				en : { translation : en },
				en_dev : { translation : enDev },
				ko : { translation : ko },
			}
		}, (err) => {
			if (err) {
				console.error('Error initializing i18next', err);
			}
		});

	window.i18next = i18next;
}

initializeI18next();
