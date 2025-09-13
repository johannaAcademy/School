<script setup lang="ts">
import CampusMap from '../components/community/CampusMap.vue'
import ExtracurricularsSection from '../components/community/ExtracurricularsSection.vue'
</script>

<template>
  <section class="page-section">
    <div class="container">
      <h1 class="page-title">{{ $t('pages.community.title') }}</h1>
      <p class="lead">{{ $t('pages.community.lead') }}</p>
      <CampusMap />
      <ExtracurricularsSection />
    </div>
  </section>
</template>

<style scoped>
.page-section { padding: 48px 0; }
.page-title { font-family: var(--font-serif); font-size: 44px; margin: 0 0 12px; color: var(--color-ink-light); }
.lead { color: var(--color-muted-light); }
</style>
