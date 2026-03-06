<!-- 主页 Dashboard.vue -->
<template>
  <div class="dashboard">
    <div class="top-bar">
      <h1>欢迎回来，shirley！</h1>
      <div class="date-range">2026年2月</div>
    </div>
    
    <!-- 核心数据卡片（并排） -->
    <div class="stats-grid">
      <el-card class="stat-card expense">
        <div class="stat-title">本月支出</div>
        <div class="stat-value">¥4,580</div>
        <div class="stat-change">较上月 ↑12%</div>
      </el-card>
      
      <el-card class="stat-card income">
        <div class="stat-title">本月收入</div>
        <div class="stat-value">¥8,000</div>
        <div class="stat-change">较上月 ↑5%</div>
      </el-card>
      
      <el-card class="stat-card balance">
        <div class="stat-title">本月结余</div>
        <div class="stat-value">¥3,420</div>
        <div class="stat-change">预算剩余 68%</div>
      </el-card>
    </div>
    
    <!-- 图表区域（左右分栏） -->
    <div class="charts-section">
      <el-card class="chart-card">
        <template #header>
          <h3>消费分类占比</h3>
          <el-select v-model="chartMonth" size="small">
            <el-option label="本月" value="current" />
            <el-option label="上月" value="last" />
          </el-select>
        </template>
        <div id="pie-chart" style="height: 300px;"></div>
      </el-card>
      
      <el-card class="chart-card">
        <template #header>
          <h3>月度收支趋势</h3>
        </template>
        <div id="line-chart" style="height: 300px;"></div>
      </el-card>
    </div>
    
    <!-- 最近交易与快速记账（左右分栏） -->
    <div class="bottom-section">
      <el-card class="recent-transactions">
        <template #header>
          <h3>最近交易记录</h3>
          <router-link to="/bills">查看全部</router-link>
        </template>
        <el-table :data="recentBills" style="width: 100%">
          <el-table-column prop="date" label="日期" width="100" />
          <el-table-column label="分类" width="80">
            <template #default="{ row }">
              <span :class="['category-icon', row.category]">{{ getCategoryIcon(row.category) }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="remark" label="备注" />
          <el-table-column prop="amount" label="金额" align="right">
            <template #default="{ row }">
              <span :class="row.type">{{ row.type === 'expense' ? '-' : '+' }}¥{{ row.amount }}</span>
            </template>
          </el-table-column>
          <!-- <el-table-column label="操作" width="80">
            <template #default="{ row }">
              <el-button size="small" @click="editBill(row)">编辑</el-button>
            </template>
          </el-table-column> -->
        </el-table>
      </el-card>
    </div>
  </div>
</template>
<script setup lang="ts">
import { reactive, ref } from 'vue';

let chartMonth = ref('')
let recentBills = ref([])
let quickForm = reactive({
  type: '',
  amount: 0.01,
  category: ''
})
const categories = [
    // 支出分类
    { id: 'food', name: '餐饮', icon: 'food', type: 'expense', color: '#FF6B6B' },
    { id: 'transport', name: '交通', icon: 'transport', type: 'expense', color: '#4ECDC4' },
    { id: 'shopping', name: '购物', icon: 'shopping', type: 'expense', color: '#FFD166' },
    { id: 'entertainment', name: '娱乐', icon: 'entertainment', type: 'expense', color: '#06D6A0' },
    { id: 'medical', name: '医疗', icon: 'medical', type: 'expense', color: '#118AB2' },
    // 收入分类
    { id: 'salary', name: '工资', icon: 'salary', type: 'income', color: '#073B4C' },
    { id: 'investment', name: '投资', icon: 'investment', type: 'income', color: '#EF476F' },
    { id: 'gift', name: '礼物', icon: 'gift', type: 'income', color: '#FFD166' }
  ]
const getCategoryIcon = (icon: string) => {}
const getCategoryName = (name: string) => {}
const editBill = (row: Object) => {} // 编辑
const handleQuickAdd = () => {} //
</script>
<style scoped>
.dashboard {
  padding: 20px;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  text-align: center;
  padding: 20px;
}
.stat-value {
  font-size: 32px;
  font-weight: bold;
  margin: 10px 0;
}
.stat-card.expense .stat-value { color: #f56c6c; }
.stat-card.income .stat-value { color: #67c23a; }
.stat-card.balance .stat-value { color: #409eff; }

.charts-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.chart-card {
  height: 400px;
}

.bottom-section {
  display: grid;
  /* grid-template-columns: 2fr 1fr; */
  gap: 20px;
}

.recent-transactions {
  min-height: 400px;
}

.quick-add {
  height: fit-content;
  position: sticky;
  top: 20px;
}

/* 表格中的分类图标 */
.category-icon.food { color: #f56c6c; }
.category-icon.transport { color: #409eff; }
.category-icon.shopping { color: #e6a23c; }
</style>