// main.js
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import store from './store'
import panelHead from './components/panelHead.vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// ✅ 先定义路由守卫，再添加动态路由
// 路由守卫 - 使用新语法
router.beforeEach((to, from) => {
  const token = localStorage.getItem('pz_token')
  const userInfo = localStorage.getItem('pz_userInfo')
  const isLoggedIn = token && userInfo

  // 非登录页面且未登录
  if (!isLoggedIn && to.path !== '/login') {
    return '/login'
  }

  // 已登录，但要去登录页
  if (isLoggedIn && to.path === '/login') {
    return '/dashboard'
  }

  return true
})

// ✅ 添加动态路由（必须在路由守卫之后，但在 mount 之前）
const addDynamicRoutes = () => {
  try {
    const localData = localStorage.getItem('pz_v3pz')
    if (localData) {
      const parsedData = JSON.parse(localData)
      const routerList = parsedData.menu?.routerList || parsedData.menu?.roterList

      if (routerList && Array.isArray(routerList)) {
        // 先提交到 store
        store.commit('dynamicMenu', routerList)

        // 再添加到路由
        routerList.forEach(item => {
          // 检查路由是否已存在，避免重复添加
          const existingRoute = router.getRoutes().find(route => route.path === item.path)
          if (!existingRoute) {
            router.addRoute('main', item)
          }
        })
      }
    }
  } catch (error) {
    console.error('添加动态路由失败:', error)
  }
}

// 创建应用
const app = createApp(App)

// 注册图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 注册全局组件
app.component('panelHead', panelHead)

// 挂载路由和 store
app.use(router)
app.use(store)

// ✅ 等待路由准备就绪后再添加动态路由和挂载应用
router.isReady().then(() => {
  addDynamicRoutes()
  app.mount('#app')
})