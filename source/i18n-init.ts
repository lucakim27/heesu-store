import { ref } from 'vue';
import i18next, { type BackendModule, type i18n } from 'i18next';

const SUPPORTED = ['en', 'ko'];
const saved = localStorage.getItem('locale') ?? 'en';
const lng = SUPPORTED.includes(saved) ? saved : 'en';
export const locale = ref(lng);

declare global {
	interface Window {
		i18next?: i18n;
	}
}

const lazyLocales: BackendModule = {
	type : 'backend',
	init() {
		// required by i18next
	},
	read(language, _namespace, callback) {
		import(`./locales/languages/${language}/app.json`).then(
			(file) => callback(null, file.default),
			(error: Error) => callback(error, false),
		);
	},
};

i18next.on('languageChanged', (next) => {
	locale.value = next;
	document.documentElement.lang = next;
});

export const i18nReady = i18next
	.use(lazyLocales)
	.init({
		lng : lng,
		debug : false,
		load : 'currentOnly',
		fallbackLng : import.meta.env.DEV ? 'en_dev' : false,
		interpolation : {
			escapeValue : false
		},
	}, (err) => {
		if (err) {
			console.error('Error initializing i18next', err);
		}
	});

window.i18next = i18next;
