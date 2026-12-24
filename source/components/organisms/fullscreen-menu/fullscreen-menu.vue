<script setup lang="ts">
import { headerLinks } from '@/data/header';

interface Props {
    isOpen?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
    isOpen: false
});

const emit = defineEmits<{
	(event: 'close'): void;
}>();

function onClick() {
	emit('close');
}
</script>

<template>
	<Transition name="menu-fade">
		<div v-if="props.isOpen" class="fullscreen-menu" role="dialog" aria-modal="true">
			<button
                type="button"
                class="close-btn"
                :aria-label="$i18n('nav', 'closeMenu')"
                @click="onClick">
				✕
			</button>

			<ul class="menu-links">
				<li v-for="link in headerLinks" :key="link.to">
					<he-navigation-link
                        variant="fullscreen"
                        :to="link.to"
                        :label="$i18n('nav', link.label)"
						@click="onClick" />
				</li>
			</ul>

			<he-user-menu type="mobile" @select="onClick" />
		</div>
	</Transition>
</template>
