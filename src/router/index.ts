import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'map',
      component: () => import('@/views/MapView.vue'),
    },
    {
      path: '/campaign',
      name: 'campaigns',
      component: () => import('@/views/MapView.vue'),
    },
    {
      path: '/person/:id/journey',
      name: 'journey',
      component: () => import('@/views/MapView.vue'),
    },
    {
      path: '/campaign/:id',
      name: 'campaign',
      component: () => import('@/views/MapView.vue'),
    },
  ],
})

export default router
