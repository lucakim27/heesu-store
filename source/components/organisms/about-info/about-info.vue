<script setup lang="ts">
import { PRINCIPLES, SPECS } from '@/data/about';
import { ref, reactive, computed } from 'vue'
import { contactService } from '@/services/contactService';
import { MIN_CONTENT_LENGTH } from '@/constants/form';
import { useToast } from 'primevue/usetoast';

const toast = useToast();

const isOpen = ref<boolean>(false);
const isSending = ref<boolean>(false);
const error = ref<string>('');
const touched = reactive({ title: false, content: false });

const form = reactive({
	title: '',
	content: ''
});

const isTitleValid = computed(
	() => form.title.trim().length > 0
);

const isContentValid = computed(
	() => form.content.trim().length >= MIN_CONTENT_LENGTH
);

async function handleSubmit() {
	const title = form.title.trim();
	const content = form.content.trim();

	if (!isTitleValid.value || !isContentValid.value) return;

	error.value = '';
	isSending.value = true;

	try {
		await contactService.send(title, content);
		form.title = '';
		form.content = '';
		touched.title = false;
		touched.content = false;
		isOpen.value = false;
		toast.add({ severity: 'success', summary: 'Form is submitted.', life: 3000 });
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
			<Transition name="modal">
				<div v-if="isOpen" class="modal-backdrop" @click.self="isOpen = false">
					<div class="modal-content">
						<button type="button" class="modal-close" :aria-label="$i18n('about', 'form.close')" @click="isOpen = false">
							<span aria-hidden="true">×</span>
						</button>
						<h3>{{ $i18n('about', 'form.heading') }}</h3>

						<form @submit.prevent="handleSubmit">
							<div class="form-group">
								<label for="title">{{ $i18n('about', 'form.title') }}</label>
								<input id="title" v-model="form.title" type="text" @blur="touched.title = true" />
								<p v-if="!isTitleValid" class="form-group__alert" :class="{ 'is-error': touched.title }">{{ $i18n('about', 'form.titleRequired') }}</p>
							</div>

							<div class="form-group">
								<label for="content">{{ $i18n('about', 'form.content') }}</label>
								<textarea id="content" v-model="form.content" rows="5" @blur="touched.content = true"></textarea>
								<p v-if="!isContentValid" class="form-group__alert" :class="{ 'is-error': touched.content }">{{ $i18n('about', 'minLength', { min: MIN_CONTENT_LENGTH }) }}</p>
							</div>

							<p v-if="error" class="form-group__alert is-error" role="alert">{{ $i18n('about', error) }}</p>
							<p v-if="isSending" class="form-group__sending">{{ $i18n('about', 'form.sending') }}</p>

							<div class="actions">
								<button class="actions__button" type="submit" :disabled="isSending || !isTitleValid || !isContentValid">{{ $i18n('about', 'form.submit') }}</button>
							</div>
						</form>
					</div>
				</div>
			</Transition>
		</Teleport>
	</section>
</template>
