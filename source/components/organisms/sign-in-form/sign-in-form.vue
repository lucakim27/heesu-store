6<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from '@/store';
import { userService } from '@/services/userService';
import type { DemoAccount } from '@/types/user';

const store = useStore();
const router = useRouter();

const username = ref('');
const password = ref('');
const demoAccounts = ref<DemoAccount[]>([]);
const isLoadingDemo = ref(true);
const hasDemoError = ref(false);

const isSigningIn = computed<boolean>(
    () => store.getters['auth/isSigningIn']
);

const errorMessage = computed<string | null>(
    () => store.getters['auth/errorMessage']
);

async function loadDemoAccounts() {
	isLoadingDemo.value = true;
	hasDemoError.value = false;
	try {
		demoAccounts.value = await userService.getDemoAccounts();
	} catch(error) {
		console.warn('Failed to load demo accounts:', error);
		hasDemoError.value = true;
	} finally {
		isLoadingDemo.value = false;
	}
}

onMounted(() => {
	store.commit('auth/SET_ERROR', null);
	loadDemoAccounts();
});

function fillDemoAccount(acc_username: string, acc_password: string) {
	username.value = acc_username;
	password.value = acc_password;
};

function removeDemoAccount(account_id: number) {
	demoAccounts.value = demoAccounts.value.filter(
		(account) => account.id !== account_id
	);
};

async function handleSubmit() {
	try {
		await store.dispatch('auth/login', {
			username: username.value.trim(),
			password: password.value,
		});
		router.replace('/'); // prevent going back after login
	} catch {
		// the login action has already set errorMessage which the form shows
	}
};
</script>

<template>
	<section class="sign-in-form">
		<!-- <he-back-link to="/">{{ $i18n('signIn', 'back') }}</he-back-link> -->

		<div class="sign-in-form__card">
			<header class="sign-in-form__header">
				<h1 class="sign-in-form__title">{{ $i18n('signIn', 'title') }}</h1>
			</header>

			<form class="sign-in-form__form" @submit.prevent="handleSubmit">
				<div class="sign-in-form__field">
					<label class="sign-in-form__label" for="sign-in-username">{{ $i18n('signIn', 'id') }}</label>
					<input id="sign-in-username" v-model="username" class="sign-in-form__input" type="text"
						autocomplete="username" :placeholder="$i18n('signIn', 'usernamePlaceholder')" required />
				</div>

				<div class="sign-in-form__field">
					<label class="sign-in-form__label" for="sign-in-password">{{ $i18n('signIn', 'password') }}</label>
					<input id="sign-in-password" v-model="password" class="sign-in-form__input" type="password"
						autocomplete="current-password" :placeholder="$i18n('signIn', 'passwordPlaceholder')" required />
				</div>

				<p v-if="errorMessage" class="sign-in-form__error" role="alert">{{ $i18n('signIn', errorMessage) }}</p>

				<button type="submit" class="sign-in-form__submit" :disabled="isSigningIn">
					{{ $i18n('signIn', isSigningIn ? 'signingIn' : 'title') }}
				</button>
			</form>

			<he-status-panel
				:loading="isLoadingDemo"
				:error="hasDemoError ? $i18n('signIn', 'demoLoadFailed') : null"
				:is-retryable="true"
				@retry="loadDemoAccounts"
			>
			<div v-if="demoAccounts.length" class="sign-in-form__demo">
				<he-section-label :label="$i18n('signIn', 'demoTitle')"></he-section-label>
				<p class="sign-in-form__demo-note">{{ $i18n('signIn', 'demoNote') }}</p>
				<ul class="sign-in-form__demo-list">
					<li v-for="account in demoAccounts" :key="account.id" class="sign-in-form__demo-row">
						<button type="button" class="sign-in-form__demo-item" @click="fillDemoAccount(account.username, account.password)">
							<img class="sign-in-form__demo-image" :src="account.image" alt="" />
							<span class="sign-in-form__demo-name">{{ account.firstName }} {{ account.lastName }}</span>
							<span class="sign-in-form__demo-meta">{{ account.username }} · {{ account.role }}</span>
						</button>
						<button type="button" class="sign-in-form__demo-remove"
							:aria-label="$i18n('signIn', 'remove', { name: `${account.firstName} ${account.lastName}` })"
							@click="removeDemoAccount(account.id)">
							<span aria-hidden="true">×</span>
						</button>
					</li>
				</ul>
			</div>
			</he-status-panel>
		</div>
	</section>
</template>
