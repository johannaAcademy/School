<script setup lang="ts">
import { ref } from 'vue'
const faqs = [
  { q: 'How do personal AI teachers work?', a: 'They adapt content and pacing in real time based on your performance and preferences.' },
  { q: 'Do I have human mentors?', a: 'Yes. Human mentors complement AI with coaching, project reviews, and accountability.' },
  { q: 'Is my data private?', a: 'We store only what is necessary and give you full control over your learning data.' },
]
const open = ref<number | null>(0)
</script>

<template>
  <section class="page-section">
    <div class="container">
      <h1 class="page-title">{{ $t('pages.about.title') }}</h1>
      <p class="lead">{{ $t('pages.about.lead') }}</p>

      <div class="faq">
        <div v-for="(f, i) in faqs" :key="i" class="faq-item card" @click="open = open===i ? null : i">
          <div class="faq-q">{{ f.q }}</div>
          <div class="faq-a" v-show="open===i">{{ f.a }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq { display: grid; gap: 10px; margin-top: 14px; }
.faq-item { padding: 14px; cursor: pointer; }
.faq-q { font-weight: 600; }
.faq-a { margin-top: 6px; color: var(--color-muted); }
</style>

<style scoped>
.page-section { padding: 48px 0; }
.page-title { font-family: var(--font-serif); font-size: 44px; margin: 0 0 12px; color: var(--color-ink-light); }
.lead { color: var(--color-muted-light); }
</style>
