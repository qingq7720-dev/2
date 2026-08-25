import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('./pages/Home.vue') },
  { path: '/genres', name: 'genres', component: () => import('./pages/Genres.vue') },
  { path: '/search', name: 'search', component: () => import('./pages/Search.vue') },
  { path: '/book/:id', name: 'book', component: () => import('./pages/BookDetail.vue') },
  { path: '/read/:chapterId', name: 'read', component: () => import('./pages/Reader.vue') },
  { path: '/shelf', name: 'shelf', component: () => import('./pages/Shelf.vue') },
  { path: '/mine', name: 'mine', component: () => import('./pages/Mine.vue') },
  { path: '/login', name: 'login', component: () => import('./pages/Login.vue') },
  { path: '/vip', name: 'vip', component: () => import('./pages/Vip.vue') },
  { path: '/pay/return', name: 'payReturn', component: () => import('./pages/PayReturn.vue') },
  { path: '/history', name: 'history', component: () => import('./pages/History.vue') },
  { path: '/transaction', name: 'transaction', component: () => import('./pages/Transaction.vue') },
  { path: '/unlocked', name: 'unlocked', component: () => import('./pages/Unlocked.vue') },
  { path: '/settings', name: 'settings', component: () => import('./pages/Settings.vue') },
  { path: '/feedback', name: 'feedback', component: () => import('./pages/Feedback.vue') },
  {
    path: '/agreement',
    name: 'agreement',
    component: () => import('./pages/Policy.vue'),
    meta: { policy: 'agreement' }
  },
  {
    path: '/privacy',
    name: 'privacy',
    component: () => import('./pages/Policy.vue'),
    meta: { policy: 'privacy' }
  },
  {
    path: '/acceptable-use-policy',
    name: 'aup',
    component: () => import('./pages/Policy.vue'),
    meta: { policy: 'aup' }
  },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

export default router
