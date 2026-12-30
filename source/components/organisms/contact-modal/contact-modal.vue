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
const errorKey = ref<string>('');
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

	errorKey.value = '';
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
		errorKey.value = 'form.failed';
	} finally {
		isSending.value = false;
	};
};

const canSubmit = computed(
	() => !isSending.value && isTitleValid.value && isContentValid.value
);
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
					<he-form-field
						for-id="title"
						:label="$i18n('about', 'form.title')"
						:message="isTitleValid ? undefined : $i18n('about', 'form.titleRequired')"
						:is-error="touched.title">
						<input id="title" v-model="form.title" type="text" @blur="touched.title = true" />
					</he-form-field>

					<he-form-field
						for-id="content"
						:label="$i18n('about', 'form.content')"
						:message="isContentValid ? undefined : $i18n('about', 'minLength', { min: MIN_CONTENT_LENGTH })"
						:is-error="touched.content">
						<textarea id="content" v-model="form.content" rows="5" @blur="touched.content = true"></textarea>
					</he-form-field>

					<p v-if="errorKey" class="form-group__alert is-error" role="alert">{{ $i18n('about', errorKey) }}</p>
					<p v-if="isSending" class="form-group__sending">{{ $i18n('about', 'form.sending') }}</p>

					<div class="actions">
						<button class="actions__button" type="submit" :disabled="!canSubmit">{{ $i18n('about', 'form.submit') }}</button>
					</div>
				</form>
			</div>
		</div>
	</Transition>
</Teleport>
</template>
