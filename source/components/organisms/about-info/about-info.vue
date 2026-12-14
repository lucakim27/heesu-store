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
		error.value = 'Title is required.';
		return;
	}

	if (content.length < MIN_CONTENT_LENGTH) {
		error.value = `Content must be at least ${MIN_CONTENT_LENGTH} characters.`;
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
		error.value = "Couldn't send your message. Please try again."
	} finally {
		isSending.value = false;
	};
};
</script>

<template>
	<section class="about-info">
		<he-back-link to="/">← BACK TO INDEX</he-back-link>

		<header class="about-info__header">
			<p class="about-info__eyebrow">HEESU STORE · MANIFESTO (2026)</p>
			<h1 class="about-info__title">Making everyday shopping feel simple again.</h1>
		</header>

		<div class="about-info__grid">
			<div class="about-info__story">
				<he-section-label label="PHILOSOPHY"></he-section-label>
				<p class="about-info__lead">
					Heesu Store was founded on a simple conviction: online shopping has become too loud,
					too cluttered, and overly complicated.
				</p>
				<p class="about-info__body">
					We bring everyday essentials—beauty, home, fashion, groceries, and electronics—together
					in one clean, easy-to-browse store. Every product, price, and detail is laid out to feel
					clear from the first click.
				</p>

				<!-- <router-link to="/" class="about-info__cta">EXPLORE PRODUCT LINEUP ↗</router-link> -->
				<button type="button" class="about-info__contact" @click="isOpen = true">CONTACT US</button>
			</div>

			<aside class="about-info__specs">
				<he-section-label label="STUDIO TELEMETRY"></he-section-label>
				<dl class="about-info__list">
					<div v-for="item in SPECS" :key="item.label" class="about-info__row">
						<dt class="about-info__dt">{{ item.label }}</dt>
						<dd class="about-info__dd">{{ item.value }}</dd>
					</div>
				</dl>
			</aside>
		</div>

		<div class="about-info__principles">
			<article v-for="principle in PRINCIPLES" :key="principle.code" class="about-info__card">
				<he-index-code :code="principle.code" class="about-info__code"></he-index-code>
				<h2 class="about-info__card-title">{{ principle.title }}</h2>
				<p class="about-info__card-desc">{{ principle.description }}</p>
			</article>
		</div>

		<Teleport to="body">
			<div v-if="isOpen" class="modal-backdrop" @click.self="isOpen = false">
				<div class="modal-content">
					<button type="button" class="modal-close" aria-label="Close" @click="isOpen = false">
						<span aria-hidden="true">×</span>
					</button>
					<h3>Request</h3>

					<form @submit.prevent="handleSubmit">
						<div class="form-group">
							<label for="title">Title</label>
							<input id="title" v-model="form.title" type="text" required />
						</div>

						<div class="form-group">
							<label for="content">Content</label>
							<textarea id="content" v-model="form.content" rows="5" required></textarea>
						</div>

						<div class="actions">
							<button type="submit" :disabled="isSending">Save</button>
						</div>

						<p v-if="error">{{ error }}</p>
						<p v-if="isSending">Sending...</p>
					</form>
				</div>
			</div>
		</Teleport>
	</section>
</template>
