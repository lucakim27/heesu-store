<script setup lang="ts">
import { PRINCIPLES, SPECS } from '@/data/about';
import { ref } from 'vue';
import ContactModal from '@/components/organisms/contact-modal/contact-modal.vue';

const isOpen = ref<boolean>(false);

</script>

<template>
	<main class="about-view">
	<section class="about-info">
		<header class="about-info__header">
			<p class="about-info__eyebrow">{{ $i18n('about', 'eyebrow') }}</p>
			<h1 class="about-info__title">{{ $i18n('about', 'title') }}</h1>
		</header>

		<div class="about-info__grid">
			<div class="about-info__story">
				<he-section-label :label="$i18n('about', 'philosophy')"></he-section-label>
				<p class="about-info__lead">{{ $i18n('about', 'lead') }}</p>
				<p class="about-info__body">{{ $i18n('about', 'body') }}</p>
				<button type="button" class="about-info__contact" @click="isOpen = true">{{ $i18n('about', 'contact') }}</button>
			</div>

			<aside class="about-info__specs">
				<he-section-label :label="$i18n('about', 'telemetry')"></he-section-label>
				<dl class="about-info__list">
					<div v-for="item in SPECS" :key="item.label" class="about-info__row">
						<dt class="about-info__dt">{{ $i18n('about', item.label) }}</dt>
						<dd class="about-info__dd">{{ $i18n('about', item.value) }}</dd>
					</div>
				</dl>
			</aside>
		</div>

		<div class="about-info__principles">
			<article v-for="principle in PRINCIPLES" :key="principle.code" class="about-info__card">
				<he-index-code :code="principle.code" class="about-info__code"></he-index-code>
				<h2 class="about-info__card-title">{{ $i18n('about', principle.title) }}</h2>
				<p class="about-info__card-desc">{{ $i18n('about', principle.description) }}</p>
			</article>
		</div>

		<contact-modal
			:isOpen="isOpen"
			@close="isOpen = false"
		/>
	</section>
	</main>
</template>
