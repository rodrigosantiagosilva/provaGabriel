import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/home',
    name: 'Home',
    component:() => import('../views/HomePage.vue')
  },
  {
    path:'/login',
    name:'Login',
    component:() => import('../views/LoginPage.vue')
    
  },
  {
    path:'/cadastro',
    name:'Cadastro',
    component:() => import('../views/CadastroPage.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
