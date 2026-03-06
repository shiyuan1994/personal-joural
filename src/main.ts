import { createApp } from 'vue'
// import './style.base.scss'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn' // 引入中文语言包
createApp(App).use(router).use(ElementPlus,{ locale: zhCn }).mount('#app')
