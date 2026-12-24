<script setup lang="ts">
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const currentYear = new Date().getFullYear();

const socialLinks = [
	{ label: 'GitHub', href: 'https://github.com/lucakim27', icon: faGithub },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/heesu-kim-6883b11a3/', icon: faLinkedin }
];
</script>

<template>
	<footer class="footer">
		<h2 class="footer__heading">{{ $i18n('footer', 'findMe') }}</h2>

		<ul class="footer__social">
			<li v-for="social in socialLinks" :key="social.label">
				<a :href="social.href" class="footer__social-link" target="_blank" rel="noopener noreferrer">
					<svg
						class="footer__icon"
						:viewBox="`0 0 ${social.icon.icon[0]} ${social.icon.icon[1]}`"
						fill="currentColor"
						aria-hidden="true"
					>
						<path :d="String(social.icon.icon[4])" />
					</svg>
					{{ social.label }}
				</a>
			</li>
		</ul>

		<he-language-menu />

		<p class="footer__copyright">© {{ currentYear }} {{ $i18n('brand', 'name') }}</p>
	</footer>
</template>
