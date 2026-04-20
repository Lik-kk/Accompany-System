<template>
  <el-menu
    :style="{wdith:!isCollapse?'230px':'64px'}"
    active-text-color="#ffd04b"
    background-color="#545c64"
    class="aside-container"
    text-color="#fff"
    @open="handleOpen"
    @close="handleClose"
    :collapse="isCollapse"
    :default-active="active"
  > 
    <p class="log-lg">{{ isCollapse? 'DIDI':'DIDI陪诊' }}</p>
    <TreeMenu :index="1" :menuData="menuData"/>
  </el-menu> 
</template>

<script setup>
  import TreeMenu from './treeMenu.vue'
  import { useRouter } from 'vue-router'
  import { reactive , computed} from 'vue'
  import { useStore } from 'vuex'

  const router = useRouter()
  const store = useStore()
  const menuData = computed(()=> store.state.menu.routerList)
  const isCollapse = computed(()=>store.state.menu.isCollapse)
  const active = computed(()=>store.state.menu.menuActive)
  
  function handleOpen(){

  }
  function handleClose(){
    
  }
</script>

<style lang="less" scoped>
  .log-lg{
    font-size: 20px;
    text-align: center;
    height: 50px;
    line-height: 50px;
    color: black;
  }
</style>
