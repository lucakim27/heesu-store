import type { ObjectDirective } from 'vue';

const listeners = new WeakMap<HTMLElement, (event: MouseEvent) => void>();

export const clickOutside: ObjectDirective<HTMLElement, () => void> = {
	mounted(element, { value : onClickOutside }) {
		function handleClick(event: MouseEvent) {
			const clickedInside = element.contains(event.target as Node);
			if (!clickedInside) onClickOutside();
		}

		listeners.set(element, handleClick);
		document.addEventListener('click', handleClick);
	},

	unmounted(element) {
		const handleClick = listeners.get(element);
		if (handleClick) document.removeEventListener('click', handleClick);
	},
};
