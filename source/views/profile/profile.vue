<script setup lang="ts">
import { computed, ref, inject } from 'vue';
import { useStore } from '@/store';
import type { User, ProfileSection } from '@/types/user';
import { buildProfileSections } from '@/utils/profileSections';
import type { Translate } from '@/plugin/i18n';

const i18n = inject<Translate>('i18n')!;
const store = useStore();
const activeIndex = ref(0);

const isAuthInitialized = computed<boolean>(
	() => store.getters['auth/isAuthInitialized'],
);

const user = computed<User | null>(() => store.getters['auth/currentUser']);

const sections = computed<ProfileSection[]>(() =>
	user.value ? buildProfileSections(user.value) : [],
);

const activeSection = computed(() => {
	const section = sections.value[activeIndex.value];
	if (!section) return null;

	return {
		title : i18n('profile', section.title).toUpperCase(),
		rows : section.rows.map((row) => ({
			label : i18n('profile', row.label),
			value : row.value,
		})),
	};
});
</script>

<template>
	<main class="profile-view">
	<section class="profile-details">
		<!-- loading authenticated user -->
		<he-status-panel
			v-if="!isAuthInitialized"
			:loading="true"
			:loading-text="$i18n('profile', 'loading')"
		/>

		<!-- logged out -->
		<div v-else-if="!user" class="profile-details__notice">
			<p class="profile-details__notice-text">
				{{ $i18n("profile", "signInPrompt") }}
			</p>
			<router-link to="/sign-in" class="profile-details__cta">{{
				$i18n("profile", "signIn")
			}}</router-link>
		</div>

		<!-- logged in -->
		<template v-else>
			<header class="profile-details__header">
				<img
					class="profile-details__image"
					:src="user.image"
					alt=""
					width="72"
					height="72"
					loading="lazy"
				/>
				<div>
					<h1 class="profile-details__name">
						{{ user.firstName }} {{ user.lastName }}
					</h1>
					<p class="profile-details__role">{{ user.role }}</p>
				</div>
			</header>

			<div class="profile-details__contents">
				<nav class="profile-details__side-bar">
					<button
						v-for="(section, index) in sections"
						:key="section.title"
						type="button"
						class="profile-details__tab"
						:class="{ active: activeIndex === index }"
						:aria-current="
							activeIndex === index ? 'true' : undefined
						"
						@click="activeIndex = index"
					>
						{{ $i18n("profile", section.title).toUpperCase() }}
					</button>
				</nav>

				<div class="profile-details__content">
					<he-info-card
						v-if="activeSection"
						:rows="activeSection.rows"
						:label="activeSection.title"
					/>
				</div>
			</div>
		</template>
	</section>
	</main>
</template>
