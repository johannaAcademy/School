<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { setLocale } from '../../i18n'

const route = useRoute()
const isActive = (name: string) => route.name === name

type Theme = 'light' | 'dark'
const theme = ref<Theme>('dark')

function setTheme(t: Theme) {
  theme.value = t
  document.documentElement.setAttribute('data-theme', t)
  localStorage.setItem('theme', t)
}

function toggleTheme() {
  setTheme(theme.value === 'dark' ? 'light' : 'dark')
}

onMounted(() => {
  const saved = localStorage.getItem('theme') as Theme | null
  if (saved === 'light' || saved === 'dark') {
    setTheme(saved)
  } else {
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    setTheme(prefersDark ? 'dark' : 'light')
  }
})

// i18n
const { t, locale } = useI18n()
function toggleLocale() {
  const next = locale.value === 'en' ? 'et' : 'en'
  setLocale(next as any)
}
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand">{{ t('brand') }}</RouterLink>
      <nav class="nav">
        <RouterLink :class="{ active: isActive('programs') }" to="/programs">{{ t('nav.programs') }}</RouterLink>
        <RouterLink :class="{ active: isActive('community') }" to="/community">{{ t('nav.community') }}</RouterLink>
        <RouterLink :class="{ active: isActive('demo') }" to="/demo">{{ t('nav.demo') }}</RouterLink>
        <RouterLink :class="{ active: isActive('about') }" to="/about">{{ t('nav.about') }}</RouterLink>
        <button class="lang-toggle" @click="toggleLocale" :aria-label="t('ui.language')">
          {{ locale === 'en' ? 'ET' : 'EN' }}
        </button>
        <button class="theme-toggle" @click="toggleTheme" :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'">
          <span v-if="theme === 'dark'">☀️</span>
          <span v-else>🌙</span>
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header { position: sticky; top: 0; z-index: 1000; background: var(--header-bg); border-bottom: 1px solid var(--color-border); backdrop-filter: blur(var(--glass-blur)); }
.header-inner { display: flex; align-items: center; justify-content: space-between; height: 72px; }
.brand { font-family: var(--font-serif); font-size: 24px; font-weight: 700; color: var(--color-ink); }
.nav { display: flex; gap: 28px; align-items: center; }
.nav a { color: var(--color-ink); opacity: 0.9; font-weight: 500; }
.nav a.active { opacity: 1; position: relative; }
.nav a.active::after { content: ""; position: absolute; left: 0; right: 0; bottom: -10px; height: 2px; background: var(--grad-primary); }
.nav .cta { padding: 8px 14px; border-radius: 999px; background: var(--grad-primary); color: white; font-weight: 600; box-shadow: 0 8px 24px rgba(124,58,237,0.35); }
.theme-toggle { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 999px; background: transparent; border: 1px solid var(--color-border); color: var(--color-ink); }
.lang-toggle { padding: 6px 10px; border: 1px solid var(--color-border); border-radius: 999px; background: var(--color-card); color: var(--color-ink); font-size: 12px; }
</style>
