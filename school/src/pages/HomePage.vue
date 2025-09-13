<script setup lang="ts">
import HeroSection from '../components/home/HeroSection.vue'
import AboutSection from '../components/home/AboutSection.vue'
import FeaturesSection from '../components/home/FeaturesSection.vue'
</script>

<template>
  <div class="home">
    <HeroSection />
    <AboutSection />
    <FeaturesSection />
  </div>
  
</template>

<style scoped>
.home { background: transparent; }
</style>
