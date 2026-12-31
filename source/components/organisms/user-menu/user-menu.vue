<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useStore } from '@/store';
import type { User } from '@/types/user';
import { useRouter } from 'vue-router';
import * as Sentry from '@sentry/vue';
import i18next from 'i18next';

const router = useRouter();

interface Props {
	type?: 'desktop' | 'mobile';
}

const props = withDefaults(defineProps<Props>(), {
	type : 'desktop',
});

const emit = defineEmits<{
	(event: 'select'): void;
}>();

const store = useStore();

const isLoggedIn = computed<boolean>(() => store.getters['auth/isLoggedIn']);

const isAuthInitialized = computed<boolean>(
	() => store.getters['auth/isAuthInitialized'],
);

const user = computed<User | null>(() => store.getters['auth/currentUser']);

const root = ref<HTMLElement | null>(null);
const trigger = ref<HTMLButtonElement | null>(null);
const isOpen = ref(false);

const fullName = computed(() =>
	user.value ? `${user.value.firstName} ${user.value.lastName}` : '',
);

function toggle() {
	isOpen.value = !isOpen.value;
}

function close() {
	isOpen.value = false;
}

// close on outside click
function onDocumentClick(event: MouseEvent) {
	if (isOpen.value && !root.value?.contains(event.target as Node)) close();
}

function onKeydown(event: KeyboardEvent) {
	if (event.key === 'Escape' && isOpen.value) {
		close();
		trigger.value?.focus();
	}
}

onMounted(() => {
	document.addEventListener('click', onDocumentClick);
	document.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
	document.removeEventListener('click', onDocumentClick);
	document.removeEventListener('keydown', onKeydown);
});

function handleSelect() {
	close();
	emit('select');
}

async function handleSignOut() {
	handleSelect();
	try {
		await store.dispatch('auth/logout');
		router.push('/');
	} catch (error) {
		Sentry.captureException(error);
		window.alert(i18next.t('userMenu.signOutFailed'));
	}
}
</script>

<template>
	<div ref="root" class="user-menu" :class="`user-menu--${props.type}`">
		<template v-if="props.type === 'desktop'">
			<template v-if="isAuthInitialized">
				<he-navigation-link
					v-if="!isLoggedIn"
					to="/sign-in"
					:label="$i18n('signIn', 'title')"
				/>

				<template v-else>
					<button
						ref="trigger"
						type="button"
						class="user-menu__trigger"
						aria-haspopup="menu"
						:aria-expanded="isOpen"
						:aria-label="
							fullName
								? $i18n('userMenu', 'accountMenuFor', {
										name: fullName,
									})
								: $i18n('userMenu', 'accountMenu')
						"
						@click="toggle"
					>
						<img
							v-if="user"
							class="user-menu__avatar"
							:src="user.image"
							alt=""
							width="36"
							height="36"
							loading="lazy"
						/>
						<span
							v-else
							class="user-menu__avatar"
							aria-hidden="true"
						></span>
					</button>

					<Transition name="user-menu-fade">
						<div
							v-if="isOpen"
							class="user-menu__dropdown"
							role="menu"
						>
							<div class="user-menu__summary">
								<template v-if="user">
									<span class="user-menu__summary-name">{{
										fullName
									}}</span>
								</template>
								<span v-else class="user-menu__summary-email">{{
									$i18n("common", "loading")
								}}</span>
							</div>

							<router-link
								to="/profile"
								class="user-menu__item"
								role="menuitem"
								@click="handleSelect"
							>
								{{ $i18n("userMenu", "profile") }}
							</router-link>
							<button
								type="button"
								class="user-menu__item"
								role="menuitem"
								@click="handleSignOut"
							>
								{{ $i18n("userMenu", "signOut") }}
							</button>
						</div>
					</Transition>
				</template>
			</template>
		</template>

		<template v-else>
			<template v-if="isAuthInitialized && isLoggedIn">
				<div class="user-menu__summary">
					<img
						v-if="user"
						class="user-menu__avatar"
						:src="user.image"
						alt=""
						width="56"
						height="56"
						loading="lazy"
					/>
					<span
						v-else
						class="user-menu__avatar"
						aria-hidden="true"
					></span>
					<span class="user-menu__summary-name">{{
						fullName || $i18n("userMenu", "account")
					}}</span>
				</div>

				<router-link
					to="/profile"
					class="user-menu__item"
					@click="handleSelect"
					>{{ $i18n("userMenu", "profile") }}</router-link
				>
				<button
					type="button"
					class="user-menu__item"
					@click="handleSignOut"
				>
					{{ $i18n("userMenu", "signOut") }}
				</button>
			</template>

			<router-link
				v-else-if="isAuthInitialized"
				to="/sign-in"
				class="user-menu__item"
				@click="handleSelect"
			>
				{{ $i18n("signIn", "title") }}
			</router-link>
		</template>
	</div>
</template>
