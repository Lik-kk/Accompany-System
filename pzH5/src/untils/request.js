// request.js
import axios from 'axios'
import { Toast } from 'vant' // 如果需要提示

const http = axios.create({
  baseURL: 'https://v3pz.itndedu.com/v3pz',
  timeout: 10000,
  headers: { "terminal": 'h5' }
})

// 添加请求拦截器
http.interceptors.request.use(function (config) {
  const token = localStorage.getItem('h5_token')
  const whiteUrl = ['/login']
  if (token && !whiteUrl.includes(config.url)) {
    config.headers['h-token'] = token
  }
  return config;
}, function (error) {
  return Promise.reject(error);
});

// 添加响应拦截器
http.interceptors.response.use(function (response) {
  // 对接口异常的数据，给用户提示
  if (response.data.code === -1) {
    Toast.fail(response.data.message || '请求失败')
  }
  if (response.data.code === -2) {
    // 清除本地存储
    localStorage.removeItem('h5_token')
    localStorage.removeItem('h5_userInfo')

    // 避免在登录页面重复跳转
    const currentPath = window.location.hash
    if (!currentPath.includes('/login')) {
      // 使用路由跳转而不是 window.location
      // 但这里无法直接访问 router，所以需要判断是否是 hash 模式
      window.location.hash = '#/login'
    }
  }
  return response;
}, function (error) {
  return Promise.reject(error);
});

export default http