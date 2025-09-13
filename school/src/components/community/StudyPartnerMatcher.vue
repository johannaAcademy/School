<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

type Subject = 'math' | 'history' | 'spanish'
type Level = 'beginner' | 'intermediate' | 'advanced'

const { t } = useI18n()

const subject = ref<Subject>('math')
const level = ref<Level>('beginner')
const suggestions = ref<Array<{ name: string; avatar: string; subject: Subject; level: Level }>>([])

function avatar(i: number) { return `https://i.pravatar.cc/64?img=${(i % 70) + 1}` }

function findMatches() {
  // Fake AI matching: generate 3 users around the selected subject/level
  const names = ['Mia','Alex','Noah','Ava','Liam','Nora','Leo','Ella','Hugo','Zoe']
  const pool: Subject[] = ['math','history','spanish']
  suggestions.value = Array.from({ length: 3 }, (_, i) => ({
    name: names[(i + Math.floor(Math.random()*names.length)) % names.length],
    avatar: avatar(i+10),
    subject: Math.random() < 0.75 ? subject.value : pool[(i+1)%pool.length],
    level: Math.random() < 0.75 ? level.value : (['beginner','intermediate','advanced'] as Level[])[(i+1)%3]
  }))
}

findMatches()
</script>

<template>
  <div class="matcher card">
    <div class="head">
      <h3>🤝 {{ t('match.title') }}</h3>
      <p class="muted">{{ t('match.lead') }}</p>
    </div>

    <div class="controls">
      <label>
        <span>{{ t('match.subject') }}</span>
        <select v-model="subject">
          <option value="math">{{ t('subjects.math') }}</option>
          <option value="history">{{ t('subjects.history') }}</option>
          <option value="spanish">{{ t('subjects.spanish') }}</option>
        </select>
      </label>
      <label>
        <span>{{ t('match.level') }}</span>
        <select v-model="level">
          <option value="beginner">{{ t('match.levels.beginner') }}</option>
          <option value="intermediate">{{ t('match.levels.intermediate') }}</option>
          <option value="advanced">{{ t('match.levels.advanced') }}</option>
        </select>
      </label>
      <button class="btn-primary" @click="findMatches">{{ t('match.find') }}</button>
    </div>

    <div class="results">
      <div v-for="(s, i) in suggestions" :key="i" class="result card">
        <img class="avatar" :src="s.avatar" alt="avatar"/>
        <div class="meta">
          <div class="name">{{ s.name }}</div>
          <div class="muted small">{{ t('match.for', { subject: t(`subjects.${s.subject}`), level: t(`match.levels.${s.level}`) }) }}</div>
        </div>
        <div class="actions">
          <button class="btn-outline">{{ t('match.view') }}</button>
          <button class="btn-primary">{{ t('match.invite') }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.matcher { padding: 16px; display: grid; gap: 12px; }
.head h3 { margin: 0; }
.controls { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; align-items: end; }
label { display: grid; gap: 6px; }
select { padding: 10px 12px; border-radius: 10px; border: 1px solid var(--color-border); background: var(--color-card); color: var(--color-ink); }
.results { display: grid; gap: 10px; }
.result { padding: 10px; display: grid; grid-template-columns: 48px 1fr auto; gap: 10px; align-items: center; }
.avatar { width: 48px; height: 48px; border-radius: 999px; border: 2px solid var(--color-border); }
.name { font-weight: 600; }
.small { font-size: 12px; }
.actions { display: flex; gap: 8px; }

@media (max-width: 900px) { .controls { grid-template-columns: 1fr; } }
</style>

