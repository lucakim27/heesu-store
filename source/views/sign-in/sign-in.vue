<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import * as Sentry from '@sentry/vue';
import { useStore } from '@/store';
import { userService } from '@/services/userService';
import type { DemoAccount } from '@/types/user';
import DemoAccountList from '@/components/organisms/demo-account-list/demo-account-list.vue';

const store = useStore();
const router = useRouter();

const username = ref('');
const password = ref('');
const demoAccounts = ref<DemoAccount[]>([]);
const isLoadingDemo = ref(true);
const hasDemoError = ref(false);

const isSigningIn = computed<boolean>(() => store.getters['auth/isSigningIn']);

const errorMessage = computed<string | null>(
	() => store.getters['auth/errorMessage'],
);

async function loadDemoAccounts() {
	isLoadingDemo.value = true;
	hasDemoError.value = false;
	try {
		demoAccounts.value = await userService.getDemoAccounts();
	} catch (error) {
		console.warn('Failed to load demo accounts:', error);
		Sentry.captureException(error);
		hasDemoError.value = true;
	} finally {
		isLoadingDemo.value = false;
	}
}

onMounted(() => {
	store.commit('auth/SET_ERROR', null);
	loadDemoAccounts();
});

function fillDemoAccount(demoUsername: string, demoPassword: string) {
	username.value = demoUsername;
	password.value = demoPassword;
}

function removeDemoAccount(accountId: number) {
	demoAccounts.value = demoAccounts.value.filter(
		(account) => account.id !== accountId,
	);
}

async function handleSubmit() {
	try {
		await store.dispatch('auth/login', {
			username : username.value.trim(),
			password : password.value,
		});
		router.replace('/'); // prevent going back after login
	} catch {
		// the login action has already set errorMessage which the form shows
	}
}
</script>

<template>
	<main class="sign-in-view">
	<section class="sign-in-form">
		<!-- <he-back-link to="/">{{ $i18n('signIn', 'back') }}</he-back-link> -->

		<div class="sign-in-form__card">
			<header class="sign-in-form__header">
				<h1 class="sign-in-form__title">
					{{ $i18n("signIn", "title") }}
				</h1>
			</header>

			<form class="sign-in-form__form" @submit.prevent="handleSubmit">
				<he-form-field
					for-id="sign-in-username"
					:label="$i18n('signIn', 'id')"
				>
					<input
						id="sign-in-username"
						v-model="username"
						type="text"
						autocomplete="username"
						:placeholder="$i18n('signIn', 'usernamePlaceholder')"
						required
					/>
				</he-form-field>

				<he-form-field
					for-id="sign-in-password"
					:label="$i18n('signIn', 'password')"
				>
					<input
						id="sign-in-password"
						v-model="password"
						type="password"
						autocomplete="current-password"
						:placeholder="$i18n('signIn', 'passwordPlaceholder')"
						required
					/>
				</he-form-field>

				<p v-if="errorMessage" class="sign-in-form__error" role="alert">
					{{ $i18n("signIn", errorMessage) }}
				</p>

				<button
					type="submit"
					class="sign-in-form__submit"
					:disabled="isSigningIn"
				>
					{{ $i18n("signIn", isSigningIn ? "signingIn" : "title") }}
				</button>
			</form>

			<he-status-panel
				:loading="isLoadingDemo"
				:error="hasDemoError ? $i18n('signIn', 'demoLoadFailed') : null"
				:is-retryable="true"
				@retry="loadDemoAccounts"
			/>

			<demo-account-list
				:demoAccounts="demoAccounts"
				@fillAccount="fillDemoAccount"
				@removeAccount="removeDemoAccount"
			/>
		</div>
	</section>
	</main>
</template>
