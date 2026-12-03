import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import CollectionView from '../views/CollectionView.vue'
import CollageView from '../views/CollageView.vue'

const router = createRouter({
  history: createWebHistory('/surreal-1982/'),

  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/collection',
      name: 'collection',
      component: CollectionView,
    },
    {
      path: '/collection/:slug',
      name: 'collage',
      component: CollageView,
      props: true,
    },
  ],

  scrollBehavior() {
    return { top: 0 }
  },
})

export default router