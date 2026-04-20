<template>
  <template v-for="(item , index) in props.menuData">
    <!--无子菜单-->
      <el-menu-item 
        :style="{ width:'230px' }"
        @click="handleClick(item,`${props.index}-${item.meta.id}`)"
        v-if="!item.children || item.children.length == 0" 
        :index="`${props.index}-${item.meta.id}`"
        :key="`${props.index}-${item.meta.id}`">
        <el-icon size="20">
          <!--采用动态组件，显示图标-->
          <component :is="item.meta.icon"></component>
        </el-icon>
        <span>{{ item.meta.name }}</span> 
      </el-menu-item>
      <!--有子菜单，采用递归-->
      <el-sub-menu v-else :index="`${props.index}-${item.meta.id}`">
        <template #title>
          <el-icon size="20">
            <component :is="item.meta.icon"></component>
          </el-icon>
          <span>{{ item.meta.name }}</span>
        </template>
        <!--调用自己，展示children-->
        <tree-menu 
        :index="`${props.index}-${item.meta.id}`" 
        :menuData="item.children"/>
      </el-sub-menu>
  </template>
</template>

<script setup>
import { useRouter } from 'vue-router'
import {useStore} from 'vuex'

 const props = defineProps(['menuData' , 'index'])
 const router = useRouter()
 const store = useStore()

 //点击菜单,路由跳转
 const handleClick = (item,active)=>{
  store.commit('addMenu',item.meta)
  store.commit('updateMenuActive' , active)
  router.push(item.meta.path)
 }
 
</script>

<style scoped>

</style>
