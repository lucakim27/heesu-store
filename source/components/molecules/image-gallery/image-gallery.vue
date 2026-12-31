<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const props = defineProps<{
	images: string[];
	alt: string;
}>();

const currentIndex = ref(0);

const currentImage = computed(
	() => props.images[currentIndex.value]
);

watch(
	() => props.images,
	() => { currentIndex.value = 0; }
);
</script>

<template>
	<div v-if="props.images.length" class="image-gallery">
		<img
			loading="lazy"
            class="image-gallery__image"
            :src="currentImage"
            :alt="props.alt"
        />

		<ul v-if="props.images.length > 1" class="image-gallery__thumbs">
			<li v-for="(image, index) in props.images" :key="image">
				<button
                    type="button"
                    class="image-gallery__thumb"
                    :class="{ 'is-current': index === currentIndex }"
					:aria-label="$i18n('product', 'showImage', { number: index + 1 })"
                    @click="currentIndex = index">

					<img
						loading="lazy"
						:src="image"
						:alt="`${props.alt} ${index + 1}`"/>
				</button>
			</li>
		</ul>
	</div>
</template>
