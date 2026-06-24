import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import FruitsView from '../views/FruitsView.vue'
import ContactView from '../views/ContactView.vue'
import GamelleView from '../views/GamelleView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Accueil' } },
  { path: '/composer', name: 'composer', component: GamelleView, meta: { title: 'Compose ta gamelle' } },
  { path: '/fruits', name: 'fruits', component: FruitsView, meta: { title: 'Nos fruits' } },
  { path: '/contact', name: 'contact', component: ContactView, meta: { title: 'Contact' } },
  // Redirige toute URL inconnue vers l'accueil
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Remonte en haut de page à chaque navigation
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
