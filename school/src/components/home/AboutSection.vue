<template>
  <section class="about">
    <div class="container about-grid">
      <div class="about-card">
        <span class="eyebrow">{{ $t('about.eyebrow') }}</span>
        <h2>{{ $t('about.title') }}</h2>
      </div>

      <div class="about-media">
        <img
          class="img img-a"
          alt="Students talking"
          src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=900&auto=format&fit=crop"
        />
        <img
          class="img img-b"
          alt="Student holding books"
          src="https://images.unsplash.com/photo-1523241190301-23375b6a5f2f?q=80&w=900&auto=format&fit=crop"
        />
      </div>

      <div class="about-text">
        <div class="grid-accent" aria-hidden="true"></div>
        <p>{{ $t('about.body') }}</p>
        <a class="learn-more" href="#">{{ $t('about.learn_more') }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about { padding: 80px 0; }
.about-grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 32px; position: relative; }
.about-card { background: var(--color-card); color: var(--color-ink); padding: 28px 32px; border-radius: 14px; max-width: 520px; transform: translateY(-20%); border: 1px solid var(--color-border); backdrop-filter: blur(var(--glass-blur)); }
.eyebrow { text-transform: uppercase; letter-spacing: 0.2em; font-size: 12px; opacity: 0.7; }
.about-card h2 { margin: 4px 0 0; font-family: var(--font-serif); font-size: clamp(22px, 3vw, 36px); line-height: 1.3; }

.about-media { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; align-items: stretch; }
.img { width: 100%; height: 260px; object-fit: cover; border-radius: 12px; }
.img-b { height: 360px; }

.about-text { position: relative; }
.about-text p { color: var(--color-muted); margin-bottom: 12px; max-width: 520px; }
.learn-more { color: var(--color-ink-light); font-weight: 600; text-decoration: none; border-bottom: 1px solid transparent; position: relative; }
.learn-more::after { content: ""; position: absolute; left: 0; right: 0; bottom: -2px; height: 2px; background: var(--grad-primary); }

.grid-accent { position: absolute; right: 16px; top: -24px; width: 180px; height: 180px; background-image: linear-gradient(var(--color-border) 1px, transparent 1px), linear-gradient(90deg, var(--color-border) 1px, transparent 1px); background-size: 24px 24px; opacity: 0.6; }

@media (max-width: 900px) {
  .about-grid { grid-template-columns: 1fr; }
  .about-card { transform: none; }
}
</style>
