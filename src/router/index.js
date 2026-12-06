import { createRouter, createWebHistory } from 'vue-router'
import FeedRouteView from '../screens/instagram-router/FeedRouteView.vue'
import PostDetailRouteView from '../screens/instagram-router/PostDetailRouteView.vue'
import ProfileRouteView from '../screens/instagram-router/ProfileRouteView.vue'

const routes = [
  {
    path: '/',
    name: 'feed',
    component: FeedRouteView,
  },
  {
    path: '/post/:id',
    name: 'post-detail',
    component: PostDetailRouteView,
  },
  {
    path: '/profile',
    name: 'profile',
    component: ProfileRouteView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
