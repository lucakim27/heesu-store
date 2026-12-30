<script setup lang="ts">
import { computed, ref } from 'vue';
import { useStore } from '@/store';
import type { User, ProfileSection } from '@/types/user';
import { buildProfileSections } from '@/utils/profileSections';

const store = useStore();
const activeIndex = ref(0)

const isAuthInitialized = computed<boolean>(
    () => store.getters['auth/isAuthInitialized']
);

const user = computed<User | null>(
    () => store.getters['auth/currentUser']
);

const sections = computed<ProfileSection[]>(
    () => user.value ? buildProfileSections(user.value) : []
);

const activeSection = computed(() => sections.value[activeIndex.value])
</script>

<template>
	<section class="profile-details">
		<!-- <he-back-link to="/">{{ $i18n('profile', 'back') }}</he-back-link> -->

		<!-- loading authenticated user -->
		<he-status-panel
			v-if="!isAuthInitialized"
			:loading="true"
			:loading-text="$i18n('profile', 'loading')"
		></he-status-panel>

		<!-- logged out -->
		<div v-else-if="!user" class="profile-details__notice">
			<p class="profile-details__notice-text">{{ $i18n('profile', 'signInPrompt') }}</p>
			<router-link to="/sign-in" class="profile-details__cta">{{ $i18n('profile', 'signIn') }}</router-link>
		</div>


		<!-- logged in -->
		<template v-else>
			<header class="profile-details__header">
				<img class="profile-details__image" :src="user.image" alt="" />
				<div>
					<h1 class="profile-details__name">{{ user.firstName }} {{ user.lastName }}</h1>
					<p class="profile-details__role">{{ user.role }}</p>
				</div>
			</header>

			<div class="profile-details__contents">
				<nav class="profile-details__side_bar">
					<button
						v-for="(section, index) in sections"
						:key="section.title"
						type="button"
						class="profile-details__tab"
						:class="{ active: activeIndex === index }"
						:aria-current="activeIndex === index ? 'true' : undefined"
						@click="activeIndex = index"
					>
						{{ $i18n('profile', section.title).toUpperCase() }}
					</button>
				</nav>
				<div class="profile-details__content">
					<article v-if="activeSection" class="profile-details__card">
						<he-section-label :label="$i18n('profile', activeSection.title).toUpperCase()"></he-section-label>
						<dl class="profile-details__list">
							<div v-for="row in activeSection.rows" :key="row.label" class="profile-details__row">
								<dt class="profile-details__dt">{{ $i18n('profile', row.label) }}</dt>
								<dd class="profile-details__dd">{{ row.value }}</dd>
							</div>
						</dl>
					</article>
				</div>
			</div>
		</template>
	</section>
</template>
