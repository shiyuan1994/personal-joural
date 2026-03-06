import { createRouter, createWebHistory} from "vue-router";
const router = createRouter({
    history: createWebHistory(), // 这里指定基本URL
    routes: [
        {
            path: '/',
            name: 'Home',
            component: () => import('@/views/home/index.vue'),
            // redirect: 
            children: [
                {
                   path: '/Overview',
                   name: 'Overview',
                   component: () => import('@/components/Overview.vue') // 总览
               },
               {
                   path: '/bills',
                   name: 'bills',
                   component: () => import('@/components/bills.vue') // 账单管理
               },
               {
                   path: '/addJournal',
                   name: 'addJournal',
                   component: () => import('@/components/addJournal.vue') // 快速记账
               },
               {
                   path: '/stats',
                   name: 'stats',
                   component: () => import('@/components/stats.vue') // 统计分析
               },
               {
                   path: '/categories',
                   name: 'categories',
                   component: () => import('@/components/categories.vue') // 分类管理
               },
            ]
        },
        // {
        //     path: '/Home',
        //     name: 'Home',
        //     component: () => import('@/views/home/index.vue')
        // }
    ]
})
export default router