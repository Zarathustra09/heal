import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SaktoSpaceView from '../views/SaktoSpaceView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/projects/saktospace',
      name: 'project-saktospace',
      component: SaktoSpaceView,
    },
  ],
})

export default router
