// utils/request.js
import axios from 'axios'
import { ElMessage } from 'element-plus'

const http = axios.create({
  baseURL: 'https://v3pz.itndedu.com/v3pz',
  timeout: 10000
})

let isRedirecting = false

// 添加请求拦截器
http.interceptors.request.use(function (config) {
  const token = localStorage.getItem('pz_token')
  const whiteUrl = ['/get/code', '/user/authentication', '/login']
  if (token && !whiteUrl.includes(config.url)) {
    config.headers['x-token'] = token
  }
  return config
}, function (error) {
  return Promise.reject(error)
})

// 添加响应拦截器
http.interceptors.response.use(function (response) {
  // 对接口异常的数据，给用户提示
  if (response.data.code === -1) {
    ElMessage.warning(response.data.message)
  }

  if (response.data.code === -2) {
    if (isRedirecting) {
      return Promise.reject(response)
    }

    localStorage.removeItem('pz_token')
    localStorage.removeItem('pz_userInfo')
    localStorage.removeItem('pz_v3pz')

    const hash = window.location.hash
    const currentPath = hash.replace('#', '')

    if (!currentPath.includes('/login') && currentPath !== '') {
      isRedirecting = true
      window.location.hash = '#/login'
      setTimeout(() => {
        isRedirecting = false
      }, 500)
    }

    return Promise.reject(response)
  }

  return response
}, function (error) {
  if (error.message && error.message.includes('Network Error')) {
    ElMessage.error('网络连接失败，请检查网络')
  }
  return Promise.reject(error)
})

export default http