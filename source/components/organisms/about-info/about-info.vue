<script setup lang="ts">
import { PRINCIPLES, SPECS } from '@/data/about';
import { ref, reactive } from 'vue'
import { contactService } from '@/services/contactService';
import { MIN_CONTENT_LENGTH } from '@/constants/form';

const isOpen = ref<boolean>(false);
const isSending = ref<boolean>(false);
const error = ref<string>('');

const form = reactive({
	title: '',
	content: ''
});

async function handleSubmit() {
	const title = form.title.trim();
	const content = form.content.trim();

	if (!title) {
		error.value = 'form.titleRequired';
		return;
	}

	if (content.length < MIN_CONTENT_LENGTH) {
		error.value = 'minLength';
		return;
	}

	error.value = '';
	isSending.value = true;

	try {
		await contactService.send(title, content);
		form.title = '';
		form.content = '';
		isOpen.value = false;
	} catch(err) {
		console.warn(err);
		error.value = 'form.failed';
	} finally {
		isSending.value = false;
	};
};
</script>

<template>
	<section class="about-info">
		<!-- <he-back-link to="/">{{ $i18n('about', 'back') }}</he-back-link> -->

		<header class="about-info__header">
			<p class="about-info__eyebrow">{{ $i18n('about', 'eyebrow') }}</p>
			<h1 class="about-info__title">{{ $i18n('about', 'title') }}</h1>
		</header>

		<div class="about-info__grid">
			<div class="about-info__story">
				<he-section-label :label="$i18n('about', 'philosophy')"></he-section-label>
				<p class="about-info__lead">{{ $i18n('about', 'lead') }}</p>
				<p class="about-info__body">{{ $i18n('about', 'body') }}</p>

				<!-- <router-link to="/" class="about-info__cta">EXPLORE PRODUCT LINEUP ↗</router-link> -->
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

		<Teleport to="body">
			<div v-if="isOpen" class="modal-backdrop" @click.self="isOpen = false">
				<div class="modal-content">
					<button type="button" class="modal-close" :aria-label="$i18n('about', 'form.close')" @click="isOpen = false">
						<span aria-hidden="true">×</span>
					</button>
					<h3>{{ $i18n('about', 'form.heading') }}</h3>

					<form @submit.prevent="handleSubmit">
						<div class="form-group">
							<label for="title">{{ $i18n('about', 'form.title') }}</label>
							<input id="title" v-model="form.title" type="text" required />
						</div>

						<div class="form-group">
							<label for="content">{{ $i18n('about', 'form.content') }}</label>
							<textarea id="content" v-model="form.content" rows="5" required></textarea>
						</div>

						<div class="actions">
							<button type="submit" :disabled="isSending">{{ $i18n('about', 'form.submit') }}</button>
						</div>

						<p v-if="error" role="alert">{{ $i18n('about', error, { min: MIN_CONTENT_LENGTH }) }}</p>
						<p v-if="isSending">{{ $i18n('about', 'form.sending') }}</p>
					</form>
				</div>
			</div>
		</Teleport>
	</section>
</template>
