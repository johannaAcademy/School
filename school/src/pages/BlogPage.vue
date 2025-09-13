<script setup lang="ts">
import { ref, computed } from 'vue'
const query = ref('')
const posts = [
  { title: 'Personal AI teachers: what changes?', tag: 'ai' },
  { title: 'Learning science behind spaced repetition', tag: 'science' },
  { title: 'Building community in virtual campuses', tag: 'community' }
]
const filtered = computed(() => posts.filter(p => p.title.toLowerCase().includes(query.value.toLowerCase())))
</script>

<template>
  <section class="page-section">
    <div class="container">
      <h1 class="page-title">{{ $t('pages.blog.title') }}</h1>
      <p class="lead">{{ $t('pages.blog.lead') }}</p>

      <input class="search" v-model="query" :placeholder="$t('blog.searchPlaceholder') as string" />

      <div class="list">
        <div v-for="p in filtered" :key="p.title" class="card item">
          <div class="title">{{ p.title }}</div>
          <div class="muted">#{{ p.tag }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.search { width: 100%; max-width: 440px; padding: 10px 12px; border-radius: 10px; border: 1px solid var(--color-border); background: var(--color-card); color: var(--color-ink); }
.list { display: grid; gap: 10px; margin-top: 12px; }
.item { padding: 14px; display: flex; align-items: center; justify-content: space-between; }
.title { font-weight: 600; }
</style>

<style scoped>
.page-section { padding: 48px 0; }
.page-title { font-family: var(--font-serif); font-size: 44px; margin: 0 0 12px; color: var(--color-ink-light); }
.lead { color: var(--color-muted-light); }
</style>
