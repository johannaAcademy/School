<template>
  <section class="hero">
    <div class="container">
      <div class="hero-top">
        <h1 class="hero-title">{{ $t('hero.title1') }}<br /><span class="gradient-text">{{ $t('hero.title2') }}</span></h1>
        <div class="hero-aside">
          <p>{{ $t('hero.lead') }}</p>
          <div class="cta-row">
            <RouterLink class="btn-primary" to="/demo">{{ $t('hero.cta_primary') }}</RouterLink>
            <RouterLink class="btn-outline" to="/about">{{ $t('hero.cta_secondary') }}</RouterLink>
        </div>
      </div>
      </div>
    </div>

    <div class="hero-image-wrap">
      <img
        class="hero-image"
        alt="Students on campus"
        src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop"
      />
    </div>
  </section>
</template>

<style scoped>
.hero { padding: 72px 0 0; background: transparent; position: relative; }
.hero::before {
  content: ""; position: absolute; inset: -80px 0 auto; height: 320px;
  background: radial-gradient(600px 240px at 10% 10%, rgba(109,40,217,0.24), transparent 60%),
              radial-gradient(600px 240px at 90% 0%, rgba(37,99,235,0.20), transparent 60%);
  pointer-events: none; z-index: -1;
}
.hero-top { display: grid; grid-template-columns: 1.2fr 1fr; gap: 32px; align-items: end; }
.hero-title { font-family: var(--font-serif); font-size: clamp(40px, 6.2vw, 78px); line-height: 1.08; margin: 0; color: var(--color-ink); }
.hero-aside p { color: var(--color-muted); margin: 0 0 16px; }
.cta-row { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
.hero-image-wrap { margin-top: 28px; }
.hero-image { width: 100%; height: 460px; object-fit: cover; border-radius: 6px; }

@media (max-width: 900px) {
  .hero-top { grid-template-columns: 1fr; }
}
</style>
