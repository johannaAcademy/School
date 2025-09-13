<script setup lang="ts">
import { useI18n } from 'vue-i18n'
defineProps<{ count: number, avatars: string[] }>()
const { t } = useI18n()
</script>

<template>
  <div class="hall">
    <div class="hero-img" role="img" aria-label="Training hall"></div>
    <div class="header">
      <h3>🏋️ {{ t('gym.title') }}</h3>
      <div class="presence">
        <div class="avatars">
          <img v-for="(a,i) in avatars" :key="i" :src="a" alt="user avatar"/>
        </div>
        <span class="count">{{ count }} {{ t('coffee.online') }}</span>
      </div>
    </div>
    <div class="video">
      <iframe
        title="Workout stream"
        src="https://www.youtube.com/embed/UBMk30rjy0o?rel=0&controls=1"
        frameborder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>
    </div>
    <div class="actions">
      <button class="btn-primary">{{ t('gym.join') }}</button>
      <button class="btn-outline">{{ t('gym.schedule') }}</button>
    </div>
  </div>
</template>

<style scoped>
.hall { display: grid; gap: 12px; }
.hero-img { height: 180px; border-radius: 12px; border: 1px solid var(--color-border); background: center/cover no-repeat url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop'); }
.header { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.presence { display: flex; align-items: center; gap: 8px; }
.avatars { display: flex; }
.avatars img { width: 28px; height: 28px; border-radius: 999px; border: 2px solid var(--color-card); margin-left: -6px; background: #999; }
.avatars img:first-child { margin-left: 0; }
.count { color: var(--color-muted); font-size: 13px; }
.video { position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; border-radius: 12px; border: 1px solid var(--color-border); }
.video iframe { position: absolute; top: 0; left: 0; width: 100%; height: 100%; border-radius: 12px; }
.actions { display: flex; gap: 10px; }
</style>

