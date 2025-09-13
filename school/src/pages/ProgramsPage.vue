<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

type Track = 'stem' | 'arts' | 'languages'
const active = ref<Track>('stem')
const { t } = useI18n()
const titleFor = (k: Track) => t(`pages.programs.tracks.${k}.title`)
const descFor = (k: Track) => t(`pages.programs.tracks.${k}.desc`)
const info = computed(() => ({ title: titleFor(active.value), desc: descFor(active.value) }))

// Top-level view selector
type View = 'hs' | 'uni' | 'cert'
const view = ref<View>('uni')

// Interests filter
type Interest = 'ai' | 'coding' | 'design' | 'music' | 'sports' | 'languages' | 'robotics' | 'entrepreneurship'
const selected = ref<Record<Interest, boolean>>({ ai: false, coding: false, design: false, music: false, sports: false, languages: false, robotics: false, entrepreneurship: false })
const sampleCourses = [
  { title: 'Intro to AI', tags: ['ai','coding'] },
  { title: 'Web Development', tags: ['coding','design'] },
  { title: 'UX/UI Studio', tags: ['design'] },
  { title: 'Spanish Conversation', tags: ['languages'] },
  { title: 'Robotics Lab', tags: ['robotics','coding'] },
  { title: 'Music Production', tags: ['music'] },
  { title: 'Sports Analytics', tags: ['sports'] },
  { title: 'Startup Basics', tags: ['entrepreneurship'] },
] as const
const onlyMy = ref(true)
const filtered = computed(() => {
  if (!onlyMy.value) return sampleCourses
  const act = Object.entries(selected.value).filter(([,v])=>v).map(([k])=>k)
  if (act.length === 0) return sampleCourses
  return sampleCourses.filter(c => c.tags.some(tag => act.includes(tag)))
})

// HS small interactivity
const grade = ref(10)
const honors = ref(false)
</script>

<template>
  <section class="page-section">
    <div class="container">
      <h1 class="page-title">{{ $t('pages.programs.title') }}</h1>
      <p class="lead">{{ $t('pages.programs.lead') }}</p>

      <div class="chips selector">
        <button class="chip" :class="{active: view==='hs'}" @click="view='hs'">🏫 {{ $t('pages.programs.tabs.hs') }}</button>
        <button class="chip" :class="{active: view==='uni'}" @click="view='uni'">🎓 {{ $t('pages.programs.tabs.uni') }}</button>
        <button class="chip" :class="{active: view==='cert'}" @click="view='cert'">📜 {{ $t('pages.programs.tabs.cert') }}</button>
      </div>

      <!-- University view -->
      <div v-if="view==='uni'">
        <div class="chips">
          <button class="chip" :class="{active: active==='stem'}" @click="active='stem'">🔬 {{ titleFor('stem') }}</button>
          <button class="chip" :class="{active: active==='arts'}" @click="active='arts'">🎨 {{ titleFor('arts') }}</button>
          <button class="chip" :class="{active: active==='languages'}" @click="active='languages'">🗣️ {{ titleFor('languages') }}</button>
        </div>
        <div class="card" style="padding:16px; margin-top:8px;">
          <h3 style="margin:0 0 6px">{{ info.title }}</h3>
          <p class="muted" style="margin:0">{{ info.desc }}</p>
        </div>
        <div class="section">
          <h2 class="section-title">{{ $t('pages.programs.degrees.title') }}</h2>
          <div class="grid">
            <div class="card item"><h4>{{ $t('pages.programs.degrees.items.cs.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.cs.desc') }}</p></div>
            <div class="card item"><h4>{{ $t('pages.programs.degrees.items.business.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.business.desc') }}</p></div>
            <div class="card item"><h4>{{ $t('pages.programs.degrees.items.design.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.design.desc') }}</p></div>
            <div class="card item"><h4>{{ $t('pages.programs.degrees.items.education.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.education.desc') }}</p></div>
            <div class="card item"><h4>{{ $t('pages.programs.degrees.items.data.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.data.desc') }}</p></div>
            <div class="card item"><h4>{{ $t('pages.programs.degrees.items.engineering.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.engineering.desc') }}</p></div>
          </div>
        </div>
        <div class="section">
          <h2 class="section-title">{{ $t('pages.programs.interests.title') }}</h2>
          <p class="muted">{{ $t('pages.programs.interests.lead') }}</p>
          <div class="tags">
            <label v-for="key in Object.keys(selected)" :key="key" class="tag">
              <input type="checkbox" v-model="(selected as any)[key]" />
              <span>{{ $t(`pages.programs.interests.tags.${key}`) }}</span>
            </label>
          </div>
          <label class="onlymy"><input type="checkbox" v-model="onlyMy" /> {{ $t('pages.programs.interests.filter') }}</label>
          <div class="grid" style="margin-top:10px;">
            <div v-for="c in filtered" :key="c.title" class="card item">
              <h4>{{ c.title }}</h4>
              <p class="muted">{{ $t('pages.programs.interests.title') }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- High School view -->
      <div v-else-if="view==='hs'">
        <div class="card" style="padding:16px; margin-top:8px; display:grid; gap:8px;">
          <div><strong>Grade:</strong> <input type="range" min="7" max="12" v-model.number="grade" /> <span>{{ grade }}</span></div>
          <label class="onlymy"><input type="checkbox" v-model="honors" /> Honors / AP / IB</label>
        </div>
        <div class="section">
          <h2 class="section-title">{{ $t('pages.programs.highschool.title') }}</h2>
          <div class="grid">
            <div class="card item"><h4>{{ $t('pages.programs.highschool.levels.foundation.title') }}</h4><p class="muted">{{ $t('pages.programs.highschool.levels.foundation.desc') }}</p></div>
            <div class="card item"><h4>{{ $t('pages.programs.highschool.levels.standard.title') }}</h4><p class="muted">{{ $t('pages.programs.highschool.levels.standard.desc') }}</p></div>
            <div class="card item"><h4>{{ $t('pages.programs.highschool.levels.honors.title') }}</h4><p class="muted">{{ $t('pages.programs.highschool.levels.honors.desc') }}</p></div>
          </div>
        </div>
      </div>

      <!-- Certificates view -->
      <div v-else>
        <div class="grid">
          <div class="card item"><h4>AI Fundamentals</h4><p class="muted">6 weeks · project certificate</p><button class="btn-primary">Enroll</button></div>
          <div class="card item"><h4>Data Analytics</h4><p class="muted">8 weeks · exam certificate</p><button class="btn-primary">Enroll</button></div>
          <div class="card item"><h4>Digital Design</h4><p class="muted">4 weeks · portfolio certificate</p><button class="btn-primary">Enroll</button></div>
        </div>
        <div class="card cert">
          <h3>{{ $t('pages.programs.cert.title') }}</h3>
          <p class="muted">{{ $t('pages.programs.cert.body') }}</p>
        </div>
      </div>

      <div class="card" style="padding:16px; margin-top:8px;">
        <h3 style="margin:0 0 6px">{{ info.title }}</h3>
        <p class="muted" style="margin:0">{{ info.desc }}</p>
      </div>

      <!-- University Degrees -->
      <div class="section">
        <h2 class="section-title">{{ $t('pages.programs.degrees.title') }}</h2>
        <div class="grid">
          <div class="card item"><h4>{{ $t('pages.programs.degrees.items.cs.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.cs.desc') }}</p></div>
          <div class="card item"><h4>{{ $t('pages.programs.degrees.items.business.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.business.desc') }}</p></div>
          <div class="card item"><h4>{{ $t('pages.programs.degrees.items.design.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.design.desc') }}</p></div>
          <div class="card item"><h4>{{ $t('pages.programs.degrees.items.education.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.education.desc') }}</p></div>
          <div class="card item"><h4>{{ $t('pages.programs.degrees.items.data.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.data.desc') }}</p></div>
          <div class="card item"><h4>{{ $t('pages.programs.degrees.items.engineering.title') }}</h4><p class="muted">{{ $t('pages.programs.degrees.items.engineering.desc') }}</p></div>
        </div>
      </div>

      <!-- High School Pathways -->
      <div class="section">
        <h2 class="section-title">{{ $t('pages.programs.highschool.title') }}</h2>
        <div class="grid">
          <div class="card item"><h4>{{ $t('pages.programs.highschool.levels.foundation.title') }}</h4><p class="muted">{{ $t('pages.programs.highschool.levels.foundation.desc') }}</p></div>
          <div class="card item"><h4>{{ $t('pages.programs.highschool.levels.standard.title') }}</h4><p class="muted">{{ $t('pages.programs.highschool.levels.standard.desc') }}</p></div>
          <div class="card item"><h4>{{ $t('pages.programs.highschool.levels.honors.title') }}</h4><p class="muted">{{ $t('pages.programs.highschool.levels.honors.desc') }}</p></div>
        </div>
      </div>

      <!-- Learn by Interest -->
      <div class="section">
        <h2 class="section-title">{{ $t('pages.programs.interests.title') }}</h2>
        <p class="muted">{{ $t('pages.programs.interests.lead') }}</p>
        <div class="tags">
          <label v-for="key in Object.keys(selected)" :key="key" class="tag">
            <input type="checkbox" v-model="(selected as any)[key]" />
            <span>{{ $t(`pages.programs.interests.tags.${key}`) }}</span>
          </label>
        </div>
        <label class="onlymy"><input type="checkbox" v-model="onlyMy" /> {{ $t('pages.programs.interests.filter') }}</label>
        <div class="grid" style="margin-top:10px;">
          <div v-for="c in filtered" :key="c.title" class="card item">
            <h4>{{ c.title }}</h4>
            <p class="muted">{{ $t('pages.programs.interests.title') }}</p>
          </div>
        </div>
      </div>

      <!-- Certification -->
      <div class="card cert">
        <h3>{{ $t('pages.programs.cert.title') }}</h3>
        <p class="muted">{{ $t('pages.programs.cert.body') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.chips { display: flex; gap: 8px; flex-wrap: wrap; margin: 12px 0; }
.chip { padding: 8px 12px; border-radius: 999px; border: 1px solid var(--color-border); background: var(--color-card); color: var(--color-ink); }
.chip.active { border-color: rgba(124,58,237,0.6); box-shadow: 0 0 0 2px rgba(124,58,237,0.15) inset; }
.section { margin-top: 22px; }
.section-title { margin: 0 0 10px; font-size: 22px; }
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.item { padding: 14px; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0; }
.tag { display: inline-flex; align-items: center; gap: 8px; padding: 6px 10px; border-radius: 999px; border: 1px solid var(--color-border); background: var(--color-card); }
.onlymy { display: inline-flex; align-items: center; gap: 8px; margin-top: 6px; }
.cert { padding: 16px; margin-top: 22px; }

@media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }
</style>

<style scoped>
.page-section { padding: 48px 0; }
.page-title { font-family: var(--font-serif); font-size: 44px; margin: 0 0 12px; color: var(--color-ink-light); }
.lead { color: var(--color-muted-light); }
</style>
