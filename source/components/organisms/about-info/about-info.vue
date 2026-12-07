<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { PRINCIPLES, SPECS } from '@/data/about';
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

        <router-link to="/" class="about-info__cta">EXPLORE PRODUCT LINEUP ↗</router-link>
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
  </section>
</template>
