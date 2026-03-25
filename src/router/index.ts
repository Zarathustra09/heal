import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SaktoSpaceView from '../views/SaktoSpaceView.vue'
import SentriSafeView from '../views/SentriSafeView.vue'
import AlbertoMansionView from '../views/AlbertoMansionView.vue'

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
    {
      path: '/projects/sentrisafe',
      name: 'project-sentrisafe',
      component: SentriSafeView,
    },
    {
      path: '/projects/alberto-mansion',
      name: 'project-alberto-mansion',
      component: AlbertoMansionView,
    },
  ],
})

export default router
