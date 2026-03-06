<!-- 侧边导航组件 Sidebar.vue -->
<template>
  <div class="page-item">
    <div class="sidebar">
      <div class="logo">💰 我的记账本</div>
       <el-menu
          active-text-color="#ffd04b"
          :default-active="$route.path"
          background-color="#545c64"
          class="el-menu-vertical-demo"
          router
          text-color="#fff"
        >
          <el-menu-item index="/Overview">
            <el-icon><HomeFilled /></el-icon>
            <span>总览</span>
          </el-menu-item>
          <el-menu-item index="/bills">
            <el-icon><List /></el-icon>
            <span>账单管理</span>
          </el-menu-item>
          <el-menu-item index="/addJournal">
            <el-icon><Plus /></el-icon>
            <span>快速记账</span>
          </el-menu-item>
          <el-menu-item index="/stats">
            <el-icon><HelpFilled /></el-icon>
            <span>统计分析</span>
          </el-menu-item>
          <el-menu-item index="/categories">
            <el-icon><Camera /></el-icon>
            <span>分类管理</span>
          </el-menu-item>
        </el-menu>
    </div>
    <div class="main-items">
      <router-view></router-view>
    </div>
  </div>
</template>
<script setup lang="ts">
import { HomeFilled, Camera, List, Plus, HelpFilled } from '@element-plus/icons-vue'
</script>
<style scoped>
.page-item {
  width: 100%;
  height: 100%;
  display: flex;
}
.sidebar {
  width: 240px;
  background: #2c3e50;
  color: white;
  /* position: fixed;
  left: 0;
  top: 0; */
}
.nav-item {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  color: #ecf0f1;
  text-decoration: none;
}
.nav-item.router-link-active {
  background: #34495e;
  border-left: 4px solid #3498db;
}
.nav-item.highlight {
  background: #e74c3c;
  margin: 10px;
  border-radius: 8px;
}
.main-items {
  width: calc(100% - 240px);
  padding: 20px;
}
</style>