// router/index.js
import { createWebHashHistory, createRouter } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('../pages/Main.vue'),
    redirect: '/home',
    children: [
      {
        path: 'home',
        meta: {
          icon: 'home-o',
          name: '首页',
          requiresAuth: true
        },
        component: () => import('../pages/Home.vue')
      },
      {
        path: 'order',
        meta: {
          icon: 'orders-o',
          name: '订单',
          requiresAuth: true
        },
        component: () => import('../pages/Order.vue')
      },
      {
        path: 'user',
        meta: {
          icon: 'user-circle-o',
          name: '我的',
          requiresAuth: true
        },
        component: () => import('../pages/User.vue')
      }
    ]
  },
  {
    path: '/login',
    name: "login",
    component: () => import('../pages/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/createOrder',
    name: "createOrder",
    component: () => import('../pages/CreateOrder.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/detail',
    name: "detail",
    component: () => import('../pages/Detail.vue'),
    meta: { requiresAuth: true }
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('h5_token')
  const userInfo = localStorage.getItem('h5_userInfo')
  const isLoggedIn = token && userInfo

  if (to.meta.requiresAuth && !isLoggedIn) {
    next('/login')
  }
  else if (to.path === '/login' && isLoggedIn) {
    next('/home')
  }
  else {
    next()
  }
})

export default router