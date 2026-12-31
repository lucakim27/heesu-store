<script setup lang="ts">
const currentYear = new Date().getFullYear();

const pageLinks = [
	{ to : '/', namespace : 'nav', key : 'home' },
	{ to : '/cart', namespace : 'cart', key : 'title' },
	{ to : '/about', namespace : 'nav', key : 'about' }
];

const socialLinks = [
	{ key : 'github', href : 'https://github.com/lucakim27' },
	{ key : 'linkedin', href : 'https://www.linkedin.com/in/heesu-kim-6883b11a3/' }
];
</script>

<template>
	<footer class="footer">
		<div class="footer__inner">
			<div class="footer__top">
				<h2 class="footer__heading">{{ $i18n('footer', 'question') }}</h2>

				<div class="footer__columns">
					<ul class="footer__list">
						<li v-for="page in pageLinks" :key="page.to">
							<router-link :to="page.to" class="footer__link">
								{{ $i18n(page.namespace, page.key) }}
							</router-link>
						</li>
					</ul>

					<ul class="footer__list">
						<li v-for="social in socialLinks" :key="social.key">
							<a :href="social.href" class="footer__link" target="_blank" rel="noopener noreferrer">
								{{ $i18n('footer', social.key) }}
							</a>
						</li>
					</ul>
				</div>
			</div>

			<div class="footer__bottom">
				<p class="footer__copyright">© {{ currentYear }} {{ $i18n('brand', 'name') }}</p>
				<he-language-menu />
			</div>
		</div>
	</footer>
</template>
