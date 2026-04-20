// router/index.js
import { createWebHashHistory, createRouter } from 'vue-router'

import Layout from '../pages/Main.vue'
import Home from '../pages/Home.vue'
import Order from '../pages/Order.vue'
import User from '../pages/User.vue'
import Login from '../pages/Login.vue'
import createOrder from '../pages/CreateOrder.vue'
import detail from '../pages/Detail.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    redirect: '/home',
    children: [
      {
        path: 'home',
        meta: {
          icon: 'home-o',
          name: '首页',
          requiresAuth: true  // 添加需要登录的标识
        },
        component: Home
      },
      {
        path: 'order',
        meta: {
          icon: 'orders-o',
          name: '订单',
          requiresAuth: true
        },
        component: Order
      },
      {
        path: 'user',
        meta: {
          icon: 'user-circle-o',
          name: '我的',
          requiresAuth: true
        },
        component: User
      }
    ]
  },
  {
    path: '/login',
    name: "login",
    component: Login,
    meta: { requiresAuth: false }
  },
  {
    path: '/createOrder',
    name: "createOrder",
    component: createOrder,
    meta: { requiresAuth: true }
  },
  {
    path: '/detail',
    name: "detail",
    component: detail,
    meta: { requiresAuth: true }
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// 全局路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('h5_token')
  const userInfo = localStorage.getItem('h5_userInfo')
  const isLoggedIn = token && userInfo

  // 需要登录的页面
  if (to.meta.requiresAuth && !isLoggedIn) {
    // 未登录，跳转到登录页
    next('/login')
  }
  // 已登录但要去登录页，跳转到首页
  else if (to.path === '/login' && isLoggedIn) {
    next('/home')
  }
  else {
    next()
  }
})

export default router