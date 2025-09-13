<script setup lang="ts">
defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()
</script>

<template>
  <teleport to="body">
    <div v-if="open" class="overlay" @click.self="emit('close')">
      <div class="modal card">
        <button class="close" @click="emit('close')" aria-label="Close">✕</button>
        <slot />
      </div>
    </div>
  </teleport>
  
</template>

<style scoped>
.overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.55); display: grid; place-items: center; z-index: 2000; }
.modal { position: relative; width: min(920px, 92vw); padding: 18px; }
.close { position: absolute; top: 8px; right: 8px; background: transparent; border: 1px solid var(--color-border); color: var(--color-ink); border-radius: 8px; width: 32px; height: 32px; }
</style>

