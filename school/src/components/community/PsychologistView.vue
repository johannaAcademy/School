<script setup lang="ts">
import { useI18n } from 'vue-i18n'
defineProps<{ count: number, avatars: string[] }>()
const { t } = useI18n()
</script>

<template>
  <div class="psy">
    <div class="hero-img" role="img" aria-label="Counseling room"></div>
    <div class="header">
      <h3>🧑‍⚕️ {{ t('psych.title') }}</h3>
      <div class="presence">
        <div class="avatars">
          <img v-for="(a,i) in avatars" :key="i" :src="a" alt="user avatar"/>
        </div>
        <span class="count">{{ count }} {{ t('coffee.online') }}</span>
      </div>
    </div>
    <p class="muted">{{ t('psych.lead') }}</p>
    <div class="actions">
      <button class="btn-primary">{{ t('psych.book') }}</button>
      <button class="btn-outline">{{ t('psych.resources') }}</button>
    </div>
  </div>
</template>

<style scoped>
.psy { display: grid; gap: 12px; }
.hero-img { height: 180px; border-radius: 12px; border: 1px solid var(--color-border); background: center/cover no-repeat url('https://images.unsplash.com/photo-1535469420023-4126b3046c99?q=80&w=1600&auto=format&fit=crop'); }
.header { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.presence { display: flex; align-items: center; gap: 8px; }
.avatars { display: flex; }
.avatars img { width: 28px; height: 28px; border-radius: 999px; border: 2px solid var(--color-card); margin-left: -6px; background: #999; }
.avatars img:first-child { margin-left: 0; }
.count { color: var(--color-muted); font-size: 13px; }
.actions { display: flex; gap: 10px; }
</style>

