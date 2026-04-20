<template>
  <div class="header-container">
    <div class="header-left flex-box">
      <el-icon class="icon" size="12" @click="store.commit('collapseMenu')"><Fold /></el-icon>
      <ul class="flex-box">
        <li v-for="(item , index) in selectMenu" :key="item.path" class="tab flex-box" 
        :class="{selected:route.path === item.path}">
          <el-icon  size="12"><component :is="item.icon" /></el-icon>
          <router-link class="text flex-box" :to="{ path:item.path }">{{ item.name }}</router-link>
          <el-icon  size="12" class="close" @click="closeTab(item,index)"><Close /></el-icon>
        </li>
      </ul>
    </div>
    <div class="header-right">
      <el-dropdown @command="handleClick">
        <div class="el-dropdown-link flex-box">
          <el-avatar
            :src="userInfo.avatar"
          />
          <p class="user-name">{{ userInfo.name }}</p>
        </div>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="cancel">退出</el-dropdown-item>
            <el-dropdown-item>Action 2</el-dropdown-item>
            <el-dropdown-item>Action 3</el-dropdown-item>
            <el-dropdown-item disabled>Action 4</el-dropdown-item>
            <el-dropdown-item divided>Action 5</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
  import {computed} from 'vue'
  import { useStore } from 'vuex'
  import {useRoute , useRouter} from 'vue-router'

  const store = useStore()
  const router = useRouter()
  //当前路由对象
  const route = useRoute()
  const selectMenu = computed(()=>store.state.menu.selectMenu)
  const closeTab = (item , index)=>{
    store.commit('closeMenu' , item)
    //1.删除的是非当前页tag
    if(route.path !== item.path){
      return
    }
    //2.删除的是当前页tag
    const selectMenuData = selectMenu.value
    //（1）删除的是最后一个tag
    if(index === selectMenuData.length){
      //现在只有这一个tag
      if(!selectMenuData.length){
        router.push('/')
      }
      //还有其他tag
      else{
        router.push({
          path:selectMenuData[index-1].path
        })
      }
    }
    //（2）删除的是中间或者最前面的一个tag
    else{
      router.push({
        path:selectMenuData[index].path
      })
    }
  }

  const handleClick = (command)=>{
    if(command === 'cancel'){
      localStorage.removeItem('pz_token')
      localStorage.removeItem('pz_userInfo')
      localStorage.removeItem('pz_v3pz')
      window.location.href = window.location.origin
    }
  }

  const userInfo = JSON.parse(localStorage.getItem('pz_userInfo'))
</script>

<style scoped>
  .flex-box{
    display: flex;
    align-items: center;
    height: 100%;
  }
  .header-container{
    display: flex;
    justify-content: space-between;
    align-items: center;  
    height: 100%;
    background-color: #fff;
    padding-right: 25px;
    
    .header-left{
      height: 100%;
      .icon:hover{
        background-color: #f5f5f5;
        cursor: pointer;
      }
      .tab{
        padding: 0 10px;
        height: 100%;
        .text{
          margin: 0 5px;
        }
        .close{
          visibility: hidden;
        }
        &.selected{
          a{
            color: #409eff;
          }
          i{
            color: #409eff;
          }
          background-color: #f5f5f5;
        }
      }
      .tab:hover{
        background-color: #f5f5f5;
        .close{
          visibility: inherit;
          cursor: pointer;
          color: black;
        }
      }
    }
  }
  .header-right{
    .user-name{
      margin-left: 10px;
    }
  }
  a{
    height: 100%;
    color: #333;
    font-size: 15px;
  }
</style>
