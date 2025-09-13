<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

type SubjectKey = 'math' | 'history' | 'spanish'
const selected = ref<SubjectKey | null>(null)
const subjectKeys: SubjectKey[] = ['math', 'history', 'spanish']
const { t } = useI18n()

function choose(s: SubjectKey) {
  selected.value = s
}

const selectedLabel = computed(() => (selected.value ? t(`subjects.${selected.value}`) : ''))
</script>

<template>
  <section class="demo-section">
    <div class="container">
      <h1 class="page-title">{{ $t('pages.demo.title') }}</h1>

      <div class="card greet">
        <div class="avatar">🤖</div>
        <div class="text">
          <h2 class="gradient-text">{{ $t('pages.demo.greetTitle') }}</h2>
          <p class="muted">{{ $t('pages.demo.greetLead') }}</p>
        </div>
      </div>

      <div class="subjects-grid">
        <button v-for="s in subjectKeys" :key="s" class="subject card" :class="{ active: selected === s }" @click="choose(s)">
          <span class="emoji" aria-hidden="true">{{ s === 'math' ? '📐' : s === 'history' ? '🏛️' : '🌎' }}</span>
          <span class="name">{{ $t(`subjects.${s}`) }}</span>
        </button>
      </div>

      <div v-if="selected" class="card next">
        <h3>{{ $t('pages.demo.greatChoice') }} <span class="gradient-text">{{ selectedLabel }}</span></h3>
        <p class="muted">{{ $t('pages.demo.warmupLead') }}</p>
        <button class="btn-primary">{{ $t('pages.demo.startLesson') }}</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.demo-section { padding: 48px 0; }
.page-title { font-family: var(--font-serif); font-size: 44px; margin: 0 0 20px; color: var(--color-ink); }

.greet { display: flex; align-items: center; gap: 16px; padding: 20px; margin-bottom: 24px; }
.avatar { font-size: 36px; }
.greet h2 { margin: 0 0 6px; }
.greet p { margin: 0; }

.subjects-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin: 16px 0 24px; }
.subject { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; padding: 20px; border-radius: 14px; border: 1px solid var(--color-border); background: var(--color-card); color: var(--color-ink); transition: transform 160ms ease, box-shadow 160ms ease, border-color 160ms ease; }
.subject:hover { transform: translateY(-3px); box-shadow: 0 16px 40px rgba(124,58,237,0.25); }
.subject.active { border-color: rgba(124,58,237,0.6); }
.emoji { font-size: 28px; }
.name { font-weight: 600; }

.next { padding: 22px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }

@media (max-width: 900px) {
  .subjects-grid { grid-template-columns: 1fr; }
  .next { flex-direction: column; align-items: flex-start; }
}
</style>
