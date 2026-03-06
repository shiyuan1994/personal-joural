<!-- 账单列表页 Bills.vue -->
<template>
  <div class="bills-page">
    <div class="page-header">
      <h1>账单管理</h1>
      <!-- <div class="header-actions">
        <el-button type="primary" @click="exportData">
          <DownloadIcon /> 导出数据
        </el-button>
        <el-button @click="showFilters = !showFilters">
          <FilterIcon /> 筛选
        </el-button>
      </div> -->
    </div>
    
    <!-- 高级筛选面板 -->
    <!-- <el-collapse-transition> -->
      <!-- <div v-show="showFilters" class="filter-panel"> -->
        <div class="filter-row">
          <el-form :model="filters" inline class="demo-form-inline">
            <el-form-item>
              <el-select v-model="filters.type" placeholder="类型">
                <el-option label="支出" value="expense" />
                <el-option label="收入" value="income" />
              </el-select>
            </el-form-item>
          <el-form-item>
            <el-date-picker
              v-model="dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD"
            />
          </el-form-item>
          <el-form-item>
            <el-input
              v-model="filters.keyword"
              placeholder="搜索备注或金额"
              style="width: 200px;"
            >
              <template #prefix>
                <SearchIcon />
              </template>
            </el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleFilter">筛选</el-button>
            <el-button @click="resetFilters">重置</el-button>
          </el-form-item>
          </el-form>
        </div>
      <!-- </div> -->
    <!-- </el-collapse-transition> -->
    
    <!-- 数据表格 -->
    <el-card>
      <el-table
        :data="billList"
        stripe
        style="width: 100%"
        @sort-change="handleSort"
      >
        <!-- <el-table-column type="selection" width="50" /> -->
        <el-table-column prop="date" label="日期" width="110">
          <template #default="{ row }">
            {{ formatDate(row.date) }}
          </template>
        </el-table-column>
        <el-table-column label="类型" width="80">
          <template #default="{ row }">
            <el-tag :type="row.type === 'expense' ? 'danger' : 'success'" size="small">
              {{ row.type === 'expense' ? '支出' : '收入' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="分类" width="100">
          <template #default="{ row }">
            <div class="category-cell">
              <span class="category-icon">{{ getCategoryIcon(row.category) }}</span>
              {{ getCategoryName(row.category) }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="150" />
        <el-table-column prop="amount" label="金额" width="120" align="right">
          <template #default="{ row }">
            <span :class="row.type" class="amount-cell">
              {{ row.type === 'expense' ? '-' : '+' }}¥{{ formatAmount(row.amount) }}
            </span>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="editBill(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="deleteBill(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.limit"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager"
          @size-change="handleSizeChange"
          @current-change="handlePageChange"
        />
      </div>
    </el-card>
  </div>
</template>
<script setup lang="ts">
import { reactive, ref } from 'vue';

let showFilters = ref(false)
let filters = reactive({
  type: '',
  category: '',
  keyword: ''
})
let pagination = reactive({
  page: 1,
  limit: 10,
  total: 20
})
let dateRange = ref('')
let chartMonth = ref('')
let billList = ref([])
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
const deleteBill = () => {}
const handleFilter = () => {} //
const resetFilters = () => {}
const formatDate = () => {}
const handleSort = () => {}
const formatAmount = () => {}
const handleSizeChange = () => {}
const handlePageChange = () => {}
</script>
<style lang="scss" scoped>
.demo-form-inline .el-input {
  // --el-input-width: 220px;
}
.demo-form-inline .el-select {
  --el-select-width: 100px;
}
</style>