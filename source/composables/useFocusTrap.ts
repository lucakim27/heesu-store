import { onBeforeUnmount, watch, type Ref } from 'vue';

const FOCUSABLE = 'a[href], button:not([disabled]), summary, input, select, textarea';

function isVisible(element: HTMLElement) {
	return element.getClientRects().length > 0;
};

export function useFocusTrap(
	container: Ref<HTMLElement | null>,
	isOpen: () => boolean,
	close: () => void,
	initialFocus: () => HTMLElement | null | undefined
) {
	let opener: HTMLElement | null = null;

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			close();
			return;
		};
		if (event.key !== 'Tab') return;
		if (!container.value) return;

		const items = Array.from(
			container.value.querySelectorAll<HTMLElement>(FOCUSABLE)
		).filter(isVisible);

		const first = items[0];
		const last = items[items.length - 1];

		if (!first || !last) return;

		const outside = !container.value.contains(document.activeElement);

		if (event.shiftKey && (outside || document.activeElement === first)) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && (outside || document.activeElement === last)) {
			event.preventDefault();
			first.focus();
		};
	}

	watch(
		isOpen,
		(open) => {
			if (open) {
				opener = document.activeElement as HTMLElement | null;
				document.addEventListener('keydown', onKeydown);
				initialFocus()?.focus();
			} else {
				document.removeEventListener('keydown', onKeydown);
				opener?.focus();
			}
		},
		{ flush : 'post' }
	);

	onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));
}
