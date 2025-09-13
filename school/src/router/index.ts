import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// Pages
import HomePage from '../pages/HomePage.vue'
import ProgramsPage from '../pages/ProgramsPage.vue'
import CommunityPage from '../pages/CommunityPage.vue'
import DemoPage from '../pages/DemoPage.vue'
import AboutPage from '../pages/AboutPage.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/programs', name: 'programs', component: ProgramsPage },
  { path: '/community', name: 'community', component: CommunityPage },
  { path: '/demo', name: 'demo', component: DemoPage },
  { path: '/about', name: 'about', component: AboutPage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
