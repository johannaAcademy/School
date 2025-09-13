<script setup lang="ts">
import { ref } from 'vue'
import Modal from '../ui/Modal.vue'
import FootballMiniGame from './FootballMiniGame.vue'
import CoffeeShopView from './CoffeeShopView.vue'
import ClassroomCustomizer from './ClassroomCustomizer.vue'
import TrainingHallView from './TrainingHallView.vue'
import PsychologistView from './PsychologistView.vue'
import HelpCenterView from './HelpCenterView.vue'
import StudyPartnerMatcher from './StudyPartnerMatcher.vue'
import { usePresence } from '../../composables/usePresence'

const SPOTS = ['coffee','field','classrooms','partners','gym','psych','help'] as const
type Spot = typeof SPOTS[number]
const openInfo = ref<Spot | null>(null)
const openGame = ref(false)
const openPartners = ref(false)

const { coffeeCount, fieldCount, coffeeAvatars, fieldAvatars, gymCount, gymAvatars, psychCount, psychAvatars, helpCount, helpAvatars } = usePresence()

function openSpot(s: Spot) {
  if (s === 'field') { openGame.value = true }
  else if (s === 'partners') { openPartners.value = true }
  else { openInfo.value = s }
}
</script>

<template>
  <div class="campus card">
    <div class="map-head">
      <h3>{{ $t('community.map.title') }}</h3>
    </div>
    <div class="map-wrap">
      <div class="map-3d">
        <!-- perspective map made from backgrounds -->
        <div class="tile path"></div>
        <button class="tile coffee hotspot" @click="openSpot('coffee')">
          <div class="thumb" style="background-image:url('https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=1200&auto=format&fit=crop')"></div>
          <div class="label">☕ {{ $t('community.map.labels.coffee') }}
            <span class="badge">{{ coffeeCount }}</span>
          </div>
          <div class="avatars">
            <img v-for="(a,i) in coffeeAvatars" :key="i" :src="a" alt="avatar"/>
          </div>
        </button>
        <button class="tile field hotspot" @click="openSpot('field')">
          <div class="thumb" style="background-image:url('https://images.unsplash.com/photo-1599050751795-5cda2c971e2d?q=80&w=1200&auto=format&fit=crop')"></div>
          <div class="label">⚽ {{ $t('community.map.labels.field') }}
            <span class="badge">{{ fieldCount }}</span>
          </div>
          <div class="avatars">
            <img v-for="(a,i) in fieldAvatars" :key="i" :src="a" alt="avatar"/>
          </div>
        </button>
        <button class="tile classes hotspot" @click="openSpot('classrooms')">
          <div class="thumb" style="background-image:url('https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1200&auto=format&fit=crop')"></div>
          <div class="label">🏫 {{ $t('community.map.labels.classes') }}</div>
        </button>

        <button class="tile partners hotspot" @click="openSpot('partners')">
          <div class="thumb" style="background-image:url('https://images.unsplash.com/photo-1543269865-0a740d43b90c?q=80&w=1200&auto=format&fit=crop')"></div>
          <div class="label">🤝 {{ $t('community.map.labels.partners') }}</div>
        </button>

        <button class="tile gym hotspot" @click="openSpot('gym')">
          <div class="thumb" style="background-image:url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop')"></div>
          <div class="label">🏋️ {{ $t('community.map.labels.gym') }} <span class="badge">{{ gymCount }}</span></div>
        </button>

        <button class="tile psych hotspot" @click="openSpot('psych')">
          <div class="thumb" style="background-image:url('https://images.unsplash.com/photo-1535469420023-4126b3046c99?q=80&w=1600&auto=format&fit=crop')"></div>
          <div class="label">🧑‍⚕️ {{ $t('community.map.labels.psych') }} <span class="badge">{{ psychCount }}</span></div>
        </button>

        <button class="tile help hotspot" @click="openSpot('help')">
          <div class="thumb" style="background-image:url('https://images.unsplash.com/photo-1527137342181-19aab11a8ee8?q=80&w=1600&auto=format&fit=crop')"></div>
          <div class="label">🆘 {{ $t('community.map.labels.help') }} <span class="badge">{{ helpCount }}</span></div>
        </button>
      </div>
    </div>

    <div class="legend">
      <span class="pill">☕ Coffee Store</span>
      <span class="pill">⚽ Football Field</span>
      <span class="pill">🏫 Classrooms</span>
    </div>
  </div>

  <Modal :open="!!openInfo" @close="openInfo=null">
    <CoffeeShopView v-if="openInfo==='coffee'" :count="coffeeCount" :avatars="coffeeAvatars" />
    <ClassroomCustomizer v-else-if="openInfo==='classrooms'" />
  </Modal>

  <Modal :open="openGame" @close="openGame=false">
    <div class="game-head">
      <h3 style="margin:8px 0 12px">⚽ {{ $t('game.modalTitle') }}</h3>
      <div class="presence">
        <div class="avatars">
          <img v-for="(a,i) in fieldAvatars" :key="i" :src="a" alt="avatar"/>
        </div>
        <span class="count">{{ fieldCount }} {{ $t('coffee.online') }}</span>
      </div>
    </div>
    <FootballMiniGame :avatars="fieldAvatars" :count="fieldCount" />
  </Modal>

  <Modal :open="openPartners" @close="openPartners=false">
    <StudyPartnerMatcher />
  </Modal>

  <Modal :open="openInfo==='gym'" @close="openInfo=null">
    <TrainingHallView :count="gymCount" :avatars="gymAvatars" />
  </Modal>

  <Modal :open="openInfo==='psych'" @close="openInfo=null">
    <PsychologistView :count="psychCount" :avatars="psychAvatars" />
  </Modal>

  <Modal :open="openInfo==='help'" @close="openInfo=null">
    <HelpCenterView :count="helpCount" :avatars="helpAvatars" />
  </Modal>
</template>

<style scoped>
.campus { padding: 16px; }
.map-head { padding: 8px 6px 6px; }
.map-wrap { position: relative; border-radius: 12px; overflow: hidden; border: 1px solid var(--color-border); perspective: 1200px; }
.map-3d { position: relative; height: 360px; background: linear-gradient(180deg, rgba(6,10,24,0.65), rgba(6,10,24,0.85)), url('https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1600&auto=format&fit=crop') center/cover no-repeat; transform: rotateX(12deg); transform-origin: top; box-shadow: inset 0 20px 60px rgba(0,0,0,0.35); }
.tile { position: absolute; width: 220px; height: 120px; border-radius: 12px; border: 1px solid var(--color-border); background: var(--color-card); box-shadow: 0 10px 40px rgba(0,0,0,0.35); overflow: hidden; }
.tile .thumb { position: absolute; inset: 0; background-size: cover; background-position: center; filter: saturate(0.9); }
.tile .label { position: absolute; left: 10px; bottom: 10px; background: rgba(0,0,0,0.45); color: #fff; padding: 4px 8px; border-radius: 999px; font-size: 13px; display: flex; align-items: center; gap: 6px; }
.tile .badge { background: rgba(0,0,0,0.55); padding: 2px 6px; border-radius: 999px; font-size: 12px; }
.hotspot { cursor: pointer; transition: transform 160ms ease, box-shadow 160ms ease; }
.hotspot:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(124,58,237,0.25); }
.coffee { left: 80px; top: 90px; }
.field { left: 500px; top: 80px; }
.classes { left: 500px; top: 230px; }
.partners { left: 80px; top: 240px; }
.gym { left: 300px; top: 200px; }
.psych { left: 300px; top: 90px; }
.help { left: 80px; top: 20px; }
.avatars { position: absolute; right: 10px; bottom: 10px; display: flex; }
.avatars img { width: 22px; height: 22px; border-radius: 999px; border: 2px solid rgba(0,0,0,0.5); margin-left: -6px; background: #999; }
.game-head { display: flex; align-items: center; justify-content: space-between; }
.legend { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 10px; }
</style>
