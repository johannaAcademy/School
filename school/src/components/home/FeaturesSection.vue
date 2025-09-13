<template>
  <section class="features">
    <div class="container features-row">
      <div class="feature">
        <div class="icon">🤖</div>
        <h3>{{ $t('features.aiTeachers.title') }}</h3>
        <p>{{ $t('features.aiTeachers.body') }}</p>
      </div>
      <div class="feature">
        <div class="icon">📈</div>
        <h3>{{ $t('features.adaptive.title') }}</h3>
        <p>{{ $t('features.adaptive.body') }}</p>
      </div>
      <div class="feature">
        <div class="icon">🤝</div>
        <h3>{{ $t('features.community.title') }}</h3>
        <p>{{ $t('features.community.body') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.features { background: transparent; padding: 40px 0; border-radius: 12px; margin: 20px 0 60px; }
.features-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.feature { text-align: left; background: var(--color-card); padding: 22px; border-radius: 14px; border: 1px solid var(--color-border); transition: transform 200ms ease, box-shadow 200ms ease; box-shadow: 0 8px 24px rgba(0,0,0,0.35); }
.feature:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(124,58,237,0.25); }
.icon { font-size: 28px; margin-bottom: 8px; }
.feature h3 { margin: 0 0 6px; font-size: 18px; color: var(--color-ink); }
.feature p { margin: 0; color: var(--color-muted); }

@media (max-width: 900px) {
  .features-row { grid-template-columns: 1fr; }
}
</style>
