<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm } = useI18n()
const categories = [
  { key: 'games', icon: '🎲' },
  { key: 'creative', icon: '🎬' },
  { key: 'culture', icon: '🎤' },
  { key: 'team', icon: '🤝' },
  { key: 'leisure', icon: '🌱' },
] as const
type CatKey = typeof categories[number]['key']
const filter = ref<'all' | CatKey>('all')
// Categories are always visible (no expand/collapse)
const joinedMap = ref<Record<string, boolean>>({})

const keyFor = (cat: CatKey, idx: number) => `${cat}:${idx}`
function toggleJoin(cat: CatKey, idx: number) {
  const k = keyFor(cat, idx)
  joinedMap.value[k] = !joinedMap.value[k]
}
function isJoined(cat: CatKey, idx: number) {
  return !!joinedMap.value[keyFor(cat, idx)]
}
function countJoined(cat: CatKey) {
  return Object.keys(joinedMap.value).filter(k => k.startsWith(cat+':') && joinedMap.value[k]).length
}

const visibleCats = computed(() => categories.filter(c => filter.value === 'all' || c.key === filter.value))
</script>

<template>
  <section class="extras">
    <div class="title-row">
      <h2 class="section-title">{{ t('extras.title') }}</h2>
      <div class="chips">
        <button class="chip" :class="{active: filter==='all'}" @click="filter='all'">{{ t('extras.all') }}</button>
        <button v-for="c in categories" :key="c.key" class="chip" :class="{active: filter===c.key}" @click="filter=c.key as any">{{ c.icon }} {{ t(`extras.${c.key}.title`) }}</button>
      </div>
    </div>

    <div class="groups">
      <div v-for="c in visibleCats" :key="c.key" class="card group">
        <div class="group-head">
          <h3>{{ c.icon }} {{ t(`extras.${c.key}.title`) }}</h3>
          <div class="actions">
            <span class="count pill">{{ countJoined(c.key) }} {{ t('extras.joined') }}</span>
          </div>
        </div>
        <ul class="items">
          <li v-for="(item, i) in (tm(`extras.${c.key}.items`) as string[])" :key="i" class="li-row">
            <span class="li-text">{{ item }}</span>
            <template v-if="!isJoined(c.key, i)">
              <button class="btn-outline small" @click.stop="toggleJoin(c.key, i)">{{ t('extras.join') }}</button>
            </template>
            <template v-else>
              <span class="pill joined">✓ {{ t('extras.joinedLabel') }}</span>
            </template>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.extras { margin-top: 18px; display: grid; gap: 10px; }
.title-row { display: grid; gap: 8px; }
.section-title { margin: 0; font-size: 22px; }
.chips { display: flex; gap: 8px; flex-wrap: wrap; }
.chip { padding: 6px 10px; border-radius: 999px; border: 1px solid var(--color-border); background: var(--color-card); color: var(--color-ink); }
.chip.active { border-color: rgba(124,58,237,0.6); box-shadow: 0 0 0 2px rgba(124,58,237,0.15) inset; }
.groups { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.group { padding: 14px; display: grid; gap: 8px; }
.group-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; cursor: pointer; }
.group h3 { margin: 0; }
.items { margin: 0; padding-left: 0; list-style: none; }
.li-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-left: 18px; margin: 6px 0; color: var(--color-muted); }
.small { padding: 6px 10px; }
.joined { background: linear-gradient(135deg, #16a34a55, #16a34a55); border: 1px solid rgba(22,163,74,0.6); }
.actions { display: flex; gap: 8px; align-items: center; }
@media (max-width: 900px) { .groups { grid-template-columns: 1fr; } }
</style>
