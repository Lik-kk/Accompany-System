const localData = localStorage.getItem('pz_v3pz')

//定义全局数据库
const state = localData ? localData.menu : {
  isCollapse: false,
  selectMenu: [],
  routerList: [],
  menuActive: '1-1'
}

//定义修改数据的方法（只有它能改state）
const mutations = {
  collapseMenu(state) {
    // 切换侧边栏展开/收起
    state.isCollapse = !state.isCollapse
  },
  // 添加菜单（暂时空的，后面用来保存点击的菜单）
  addMenu(state, payload) {
    //对数据进行去重(如果等于-1，则当前的path在payload中不存在)
    if (state.selectMenu.findIndex(item => item.path === payload.path) === -1) {
      state.selectMenu.push(payload)
    }
  },
  closeMenu(state, payload) {
    //找到点击数据的索引
    const index = state.selectMenu.findIndex(val => val.name === payload.name)
    state.selectMenu.splice(index, 1)
  },
  dynamicMenu(state, payload) {
    //通过glob导入'views'所有文件
    const modules = import.meta.glob('../views/**/**/*.vue')
    console.log(modules)
    function routerSet(router) {
      router.forEach(route => {
        //判断没有子菜单,拼接路由数据
        if (!route.children) {
          const path = `../views${route.meta.path}`
          // 优先找 精确匹配
          let comp = modules[path] || modules[path + '.vue']
          // 兜底：不区分大小写查找
          if (!comp) {
            const key = Object.keys(modules).find(k =>
              k.toLowerCase() === (path + '.vue').toLowerCase()
            )
            comp = modules[key]
          }
          route.component = comp
        } else {
          routerSet(route.children)
        }
      })
    }
    routerSet(payload)
    //拿到完整的路由数据
    state.routerList = payload
  },
  updateMenuActive(state, payload) {
    state.menuActive = payload
  }
}

export default { state, mutations }