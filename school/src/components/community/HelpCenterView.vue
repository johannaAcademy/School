<script setup lang="ts">
import { useI18n } from 'vue-i18n'
defineProps<{ count: number, avatars: string[] }>()
const { t } = useI18n()
</script>

<template>
  <div class="help">
    <div class="hero-img" role="img" aria-label="Help center"></div>
    <div class="header">
      <h3>🆘 {{ t('help.title') }}</h3>
      <div class="presence">
        <div class="avatars">
          <img v-for="(a,i) in avatars" :key="i" :src="a" alt="avatar"/>
        </div>
        <span class="count">{{ count }} {{ t('coffee.online') }}</span>
      </div>
    </div>
    <p class="muted">{{ t('help.lead') }}</p>
    <div class="actions">
      <button class="btn-primary">{{ t('help.center') }}</button>
      <button class="btn-outline">{{ t('help.faq') }}</button>
    </div>
  </div>
</template>

<style scoped>
.help { display: grid; gap: 12px; }
.hero-img { height: 180px; border-radius: 12px; border: 1px solid var(--color-border); background: center/cover no-repeat url('https://images.unsplash.com/photo-1527137342181-19aab11a8ee8?q=80&w=1600&auto=format&fit=crop'); }
.header { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.presence { display: flex; align-items: center; gap: 8px; }
.avatars { display: flex; }
.avatars img { width: 28px; height: 28px; border-radius: 999px; border: 2px solid var(--color-card); margin-left: -6px; background: #999; }
.avatars img:first-child { margin-left: 0; }
.count { color: var(--color-muted); font-size: 13px; }
.actions { display: flex; gap: 10px; }
</style>

