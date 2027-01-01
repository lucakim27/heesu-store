import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { clickOutside } from './click-outside';

type Hook = (el: HTMLElement, binding?: { value: () => void }) => void;

const mounted = clickOutside.mounted as unknown as Hook;
const unmounted = clickOutside.unmounted as unknown as Hook;

const inside = new EventTarget();
const el = {
	contains : (node: unknown) => node === inside,
} as unknown as HTMLElement;

describe('v-click-outside', () => {
	const add = vi.fn();
	const remove = vi.fn();

	const clickOn = (target: EventTarget) => add.mock.calls[0]?.[1]({ target });

	beforeEach(() => {
		vi.stubGlobal('document', { addEventListener : add, removeEventListener : remove });
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		vi.resetAllMocks();
	});

	it('calls the handler for a click outside the element', () => {
		const handler = vi.fn();
		mounted(el, { value : handler });

		clickOn(new EventTarget());

		expect(handler).toHaveBeenCalledOnce();
	});

	it('ignores a click inside the element', () => {
		const handler = vi.fn();
		mounted(el, { value : handler });

		clickOn(inside);

		expect(handler).not.toHaveBeenCalled();
	});

	it('removes its listener when unmounted', () => {
		mounted(el, { value : vi.fn() });
		const listener = add.mock.calls[0]?.[1];

		unmounted(el);

		expect(remove).toHaveBeenCalledWith('click', listener);
	});
});
