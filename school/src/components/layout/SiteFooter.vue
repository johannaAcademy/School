<template>
  <footer class="site-footer">
    <div class="container">{{ $t('footer.copyright', { year: new Date().getFullYear() }) }}</div>
  </footer>
</template>

<style scoped>
.site-footer { border-top: 1px solid var(--color-border); padding: 12px 0; color: var(--color-muted); backdrop-filter: blur(var(--glass-blur)); background: var(--footer-bg); font-size: 13px; }
</style>
