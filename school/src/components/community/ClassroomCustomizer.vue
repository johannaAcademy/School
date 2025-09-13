<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'

type EnvKey = 'forest' | 'nature' | 'spain' | 'classroom' | 'cozy'
const { t } = useI18n()
const options: Record<EnvKey, { label: () => string; img: string }> = {
  forest: { label: () => t('study.options.forest'), img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop' },
  nature: { label: () => t('study.options.nature'), img: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop' },
  spain: { label: () => t('study.options.spain'), img: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=1600&auto=format&fit=crop' },
  classroom: { label: () => t('study.options.classroom'), img: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1600&auto=format&fit=crop' },
  cozy: { label: () => t('study.options.cozy'), img: 'https://images.unsplash.com/photo-1549187774-b4e9b0445b06?q=80&w=1600&auto=format&fit=crop' },
}

const selected = ref<EnvKey>('classroom')
watch(selected, (v) => localStorage.setItem('studyEnv', v))

function load() {
  const v = localStorage.getItem('studyEnv') as EnvKey | null
  if (v && options[v]) selected.value = v
}
load()
</script>

<template>
  <div class="customizer">
    <div class="preview" :style="{ backgroundImage: `url(${options[selected].img})` }">
      <div class="overlay">
        <h3>{{ t('study.title') }}</h3>
        <p class="muted">{{ t('study.subtitle') }}</p>
        <button class="btn-primary">{{ t('study.start') }}</button>
      </div>
    </div>

    <div class="options">
      <button v-for="(o, key) in options" :key="key" class="opt" :class="{active: key===selected}" @click="selected = key as any">
        <span class="thumb" :style="{ backgroundImage: `url(${o.img})` }" />
        <span class="label">{{ o.label() }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.customizer { display: grid; gap: 12px; }
.preview { height: 260px; border-radius: 12px; overflow: hidden; border: 1px solid var(--color-border); background: center/cover no-repeat; position: relative; }
.overlay { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.35)); padding: 16px; display: flex; flex-direction: column; justify-content: end; }
.options { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
.opt { display: grid; gap: 6px; padding: 8px; border-radius: 10px; border: 1px solid var(--color-border); background: var(--color-card); color: var(--color-ink); }
.opt.active { border-color: rgba(124,58,237,0.6); box-shadow: 0 0 0 2px rgba(124,58,237,0.15) inset; }
.thumb { width: 100%; height: 54px; border-radius: 8px; background: center/cover no-repeat; }
.label { font-size: 13px; }

@media (max-width: 900px) { .options { grid-template-columns: repeat(2, 1fr); } }
</style>
