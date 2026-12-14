6<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from '@/store';
import { userService } from '@/services/userService';
import type { DemoAccount } from '@/types/user';

const store = useStore();
const router = useRouter();

const username = ref('');
const password = ref('');
const demoAccounts = ref<DemoAccount[]>([]);

const isSigningIn = computed<boolean>(
    () => store.getters['auth/isSigningIn']
);

const errorMessage = computed<string | null>(
    () => store.getters['auth/errorMessage']
);

onMounted(async () => {
	store.commit('auth/SET_ERROR', null);
	try {
		demoAccounts.value = await userService.getDemoAccounts();
	} catch(error) {
		console.warn('Failed to load demo accounts:', error);
	}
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
		<he-back-link to="/">← BACK TO INDEX</he-back-link>

		<div class="sign-in-form__card">
			<header class="sign-in-form__header">
				<h1 class="sign-in-form__title">Sign in</h1>
			</header>

			<form class="sign-in-form__form" @submit.prevent="handleSubmit">
				<div class="sign-in-form__field">
					<label class="sign-in-form__label" for="sign-in-username">ID</label>
					<input id="sign-in-username" v-model="username" class="sign-in-form__input" type="text"
						autocomplete="username" placeholder="Enter your username..." required />
				</div>

				<div class="sign-in-form__field">
					<label class="sign-in-form__label" for="sign-in-password">Password</label>
					<input id="sign-in-password" v-model="password" class="sign-in-form__input" type="password"
						autocomplete="current-password" placeholder="Enter your password..." required />
				</div>

				<p v-if="errorMessage" class="sign-in-form__error" role="alert">{{ errorMessage }}</p>

				<button type="submit" class="sign-in-form__submit" :disabled="isSigningIn">
					{{ isSigningIn ? 'Signing in...' : 'Sign in' }}
				</button>
			</form>

			<div v-if="demoAccounts.length" class="sign-in-form__demo">
				<he-section-label label="DEMO ACCOUNTS"></he-section-label>
				<p class="sign-in-form__demo-note">
					Demo only: these are public DummyJSON test accounts. Selecting one fills in its password.
				</p>
				<ul class="sign-in-form__demo-list">
					<li v-for="account in demoAccounts" :key="account.id" class="sign-in-form__demo-row">
						<button type="button" class="sign-in-form__demo-item" @click="fillDemoAccount(account.username, account.password)">
							<img class="sign-in-form__demo-image" :src="account.image" alt="" />
							<span class="sign-in-form__demo-name">{{ account.firstName }} {{ account.lastName }}</span>
							<span class="sign-in-form__demo-meta">{{ account.username }} · {{ account.role }}</span>
						</button>
						<button type="button" class="sign-in-form__demo-remove"
							:aria-label="`Remove ${account.firstName} ${account.lastName} from the list`"
							@click="removeDemoAccount(account.id)">
							<span aria-hidden="true">×</span>
						</button>
					</li>
				</ul>
			</div>
		</div>
	</section>
</template>
