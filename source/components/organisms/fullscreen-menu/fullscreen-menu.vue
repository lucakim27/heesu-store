<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue';
import { headerLinks } from '@/data/header';
import UserMenu from '@/components/organisms/user-menu/user-menu.vue';

interface Props {
    isOpen?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
	isOpen : false
});

const emit = defineEmits<{
	(event: 'close'): void;
}>();

function onClick() {
	emit('close');
}

const menu = ref<HTMLElement | null>(null);
const closeButton = ref<HTMLButtonElement | null>(null);
let opener: HTMLElement | null = null;

function onKeydown(event: KeyboardEvent) {
	if (event.key === 'Escape') {
		emit('close');
		return;
	}
	if (event.key !== 'Tab' || !menu.value) return;

	// keep Tab inside the menu, skipping anything hidden
	const items = Array.from(
		menu.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), summary, input, select')
	).filter((item) => item.getClientRects().length > 0);
	const first = items[0];
	const last = items[items.length - 1];
	if (!first || !last) return;

	const outside = !menu.value.contains(document.activeElement);
	if (event.shiftKey && (outside || document.activeElement === first)) {
		event.preventDefault();
		last.focus();
	} else if (!event.shiftKey && (outside || document.activeElement === last)) {
		event.preventDefault();
		first.focus();
	}
}

// 'post' waits until the menu is on the page
watch(
	() => props.isOpen,
	(isOpen) => {
		if (isOpen) {
			opener = document.activeElement as HTMLElement | null;
			document.addEventListener('keydown', onKeydown);
			closeButton.value?.focus();
		} else {
			document.removeEventListener('keydown', onKeydown);
			opener?.focus();
		}
	},
	{ flush : 'post' }
);

onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));
</script>

<template>
	<Transition name="menu-fade">
		<div
			v-if="props.isOpen"
			ref="menu"
			class="fullscreen-menu"
			role="dialog"
			aria-modal="true"
			:aria-label="$i18n('nav', 'main')"
		>
			<div class="fullscreen-menu__top">
				<span class="fullscreen-menu__brand">{{ $i18n('brand', 'name') }}</span>
				<button
					ref="closeButton"
					type="button"
					class="close-btn"
					:aria-label="$i18n('nav', 'closeMenu')"
					@click="onClick">
					✕
				</button>
			</div>

			<ul class="menu-links">
				<li v-for="link in headerLinks" :key="link.to">
					<he-navigation-link
						variant="fullscreen"
						:to="link.to"
						:label="$i18n('nav', link.label)"
						@click="onClick" />
				</li>
			</ul>

			<user-menu type="mobile" @select="onClick" />
		</div>
	</Transition>
</template>
