import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Products from './views/Products.vue'
import Carts from './views/Carts.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/products', name: 'products', component: Products},
  { path: '/carts', name: 'carts', component: Carts},
  
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
