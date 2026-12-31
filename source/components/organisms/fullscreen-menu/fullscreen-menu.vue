<script setup lang="ts">
import { ref } from 'vue';
import { headerLinks } from '@/data/header';
import UserMenu from '@/components/organisms/user-menu/user-menu.vue';
import { useFocusTrap } from '@/composables/useFocusTrap';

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

useFocusTrap(menu, () => props.isOpen, onClick, () => closeButton.value);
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
