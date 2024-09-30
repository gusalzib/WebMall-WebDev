import { createRouter, createWebHistory } from 'vue-router'

import Home from './views/Home.vue'
import Products from './views/Products.vue'
import Buyers from './views/Buyers.vue';
import SingleBuyer from './views/SingleBuyer.vue';

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/products', name: 'products', component: Products },
  { path: '/buyers', name: 'buyers', component: Buyers },
  { path: '/buyers/:buyer_id', name: 'buyer', component: SingleBuyer}
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
