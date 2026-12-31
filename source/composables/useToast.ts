import { ref } from 'vue';

export const toastMessage = ref('');
let timer: ReturnType<typeof setTimeout>;

export function showToast(message: string) {
	toastMessage.value = message;
	clearTimeout(timer);
	timer = setTimeout(() => { toastMessage.value = ''; }, 3000);
}
