<script setup lang="ts">
import { contactService } from '@/services/contactService';
import { ref, reactive, computed } from 'vue'
import { MIN_CONTENT_LENGTH } from '@/constants/form';
import { useToast } from 'primevue/usetoast';

const props = defineProps<{
	isOpen: boolean;
}>();

const toast = useToast();
const isSending = ref<boolean>(false);
const error = ref<string>('');
const touched = reactive({ title: false, content: false });

const isTitleValid = computed(
	() => form.title.trim().length > 0
);

const isContentValid = computed(
	() => form.content.trim().length >= MIN_CONTENT_LENGTH
);

const form = reactive({
	title: '',
	content: ''
});

const emit = defineEmits<{
	(event: 'close'): void;
}>();

function close() {
	emit('close');
};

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
		close();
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
<Teleport to="body">
	<Transition name="modal">
		<div v-if="isOpen" class="modal-backdrop" @click.self="close">
			<div class="modal-content">
				<button type="button" class="modal-close" :aria-label="$i18n('about', 'form.close')" @click="close">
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
</template>
