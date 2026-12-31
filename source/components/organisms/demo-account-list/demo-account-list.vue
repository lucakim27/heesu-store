<script setup lang="ts">
import type { DemoAccount } from '@/types/user';

defineProps<{
	demoAccounts: DemoAccount[];
}>();

const emit = defineEmits<{
	(event: 'fillAccount', username: string, password: string): void;
	(event: 'removeAccount', id: number): void;
}>();

function onClickFillAccount(username: string, password: string) {
	emit('fillAccount', username, password);
};

function onClickRemoveAccount(id: number) {
	emit('removeAccount', id);
};
</script>
<template>
	<div v-if="demoAccounts.length" class="demo-account-list">
		<he-section-label :label="$i18n('signIn', 'demoTitle')"></he-section-label>
		<p class="demo-account-list__note">{{ $i18n('signIn', 'demoNote') }}</p>
		<ul class="demo-account-list__list">
			<li v-for="account in demoAccounts" :key="account.id" class="demo-account-list__row">
				<button type="button" class="demo-account-list__item" @click="onClickFillAccount(account.username, account.password)">
					<img
						class="demo-account-list__image"
						:src="account.image"
						alt=""
						width="36"
						height="36"
						loading="lazy" />
					<span class="demo-account-list__name">{{ account.firstName }} {{ account.lastName }}</span>
					<span class="demo-account-list__meta">{{ account.username }} · {{ account.role }}</span>
				</button>
				<button type="button" class="demo-account-list__remove"
					:aria-label="$i18n('signIn', 'remove', { name: `${account.firstName} ${account.lastName}` })"
					@click="onClickRemoveAccount(account.id)">
					<span aria-hidden="true">×</span>
				</button>
			</li>
		</ul>
	</div>
</template>
