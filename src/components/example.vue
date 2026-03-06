<!-- src/views/Bills.vue -->
<template>
  <div class="bills-container">
    <!-- 筛选栏 -->
    <div class="filter-bar">
      <el-date-picker
        v-model="dateRange"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        value-format="YYYY-MM-DD"
        @change="handleDateChange"
      />
      
      <el-select v-model="filterType" placeholder="类型" @change="handleFilterChange">
        <el-option label="全部" value="" />
        <el-option label="支出" value="expense" />
        <el-option label="收入" value="income" />
      </el-select>
      
      <el-select v-model="filterCategory" placeholder="分类" @change="handleFilterChange">
        <el-option label="全部" value="" />
        <el-option
          v-for="cat in categories"
          :key="cat.id"
          :label="cat.name"
          :value="cat.id"
        />
      </el-select>
      
      <el-input
        v-model="keyword"
        placeholder="搜索备注"
        style="width: 200px"
        @input="handleSearch"
      >
        <template #prefix>
          <el-icon><Search /></el-icon>
        </template>
      </el-input>
    </div>
    
    <!-- 账单列表 -->
    <el-table
      v-loading="billStore.loading"
      :data="billStore.filteredBills"
      stripe
      style="width: 100%; margin-top: 20px"
    >
      <el-table-column prop="date" label="日期" width="120">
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
            <span>{{ getCategoryName(row.category) }}</span>
          </div>
        </template>
      </el-table-column>
      
      <el-table-column prop="remark" label="备注" />
      
      <el-table-column prop="amount" label="金额" width="120" align="right">
        <template #default="{ row }">
          <span :class="row.type" class="amount">
            {{ row.type === 'expense' ? '-' : '+' }}¥{{ formatAmount(row.amount) }}
          </span>
        </template>
      </el-table-column>
      
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="{ row }">
          <el-button size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 分页 -->
    <div class="pagination">
      <el-pagination
        v-model:current-page="billStore.pagination.page"
        v-model:page-size="billStore.pagination.limit"
        :total="billStore.pagination.total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="handleSizeChange"
        @current-change="handlePageChange"
      />
    </div>
    
    <!-- 添加账单按钮 -->
    <el-button
      type="primary"
      class="add-button"
      @click="showAddDialog = true"
    >
      <el-icon><Plus /></el-icon>
      添加账单
    </el-button>
    
    <!-- 添加账单抽屉 -->
    <AddBill
      v-model:visible="showAddDialog"
      @success="handleAddSuccess"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { Search, Plus } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useBillStore } from '@/stores/bill'
import { useCategoryStore } from '@/stores/category'
import AddBill from '@/components/AddBill.vue'

const billStore = useBillStore()
const categoryStore = useCategoryStore()

// 筛选数据
const dateRange = ref([])
const filterType = ref('')
const filterCategory = ref('')
const keyword = ref('')
const showAddDialog = ref(false)

// 组件挂载时获取数据
onMounted(async () => {
  await Promise.all([
    billStore.fetchBills(),
    categoryStore.fetchCategories()
  ])
})

// 获取分类数据
const categories = computed(() => categoryStore.categories)

// 处理筛选变化
const handleFilterChange = () => {
  billStore.updateFilters({
    type: filterType.value,
    category: filterCategory.value,
    startDate: dateRange.value?.[0] || '',
    endDate: dateRange.value?.[1] || '',
    keyword: keyword.value
  })
  billStore.fetchBills()
}

// 处理日期变化
const handleDateChange = (dates) => {
  if (dates && dates.length === 2) {
    billStore.updateFilters({
      startDate: dates[0],
      endDate: dates[1]
    })
  } else {
    billStore.updateFilters({
      startDate: '',
      endDate: ''
    })
  }
  billStore.fetchBills()
}

// 处理搜索（防抖）
let searchTimer = null
const handleSearch = () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    billStore.updateFilters({ keyword: keyword.value })
    billStore.fetchBills()
  }, 300)
}

// 处理分页变化
const handleSizeChange = (size) => {
  billStore.updatePagination({ limit: size, page: 1 })
  billStore.fetchBills()
}

const handlePageChange = (page) => {
  billStore.updatePagination({ page })
  billStore.fetchBills()
}

// 处理添加成功
const handleAddSuccess = () => {
  // 重新获取数据，确保显示最新数据
  billStore.fetchBills()
}

// 处理编辑
const handleEdit = (bill) => {
  // 这里可以打开编辑对话框
  console.log('编辑账单:', bill)
}

// 处理删除
const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这条账单吗？', '提示', {
      type: 'warning'
    })
    
    await billStore.deleteBill(id)
    // 删除后不需要重新获取，因为store中已经更新
  } catch (error) {
    // 用户取消删除
  }
}

// 工具函数
const getCategoryIcon = (categoryId) => {
  const category = categories.value.find(cat => cat.id === categoryId)
  return category?.icon || '💰'
}

const getCategoryName = (categoryId) => {
  const category = categories.value.find(cat => cat.id === categoryId)
  return category?.name || '未知'
}

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  return `${month}-${day}`
}

const formatAmount = (amount) => {
  return Number(amount).toFixed(2)
}
</script>

<style scoped>
.bills-container {
  padding: 20px;
}

.filter-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.category-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.category-icon {
  font-size: 18px;
}

.amount {
  font-weight: bold;
}

.amount.expense {
  color: #f56c6c;
}

.amount.income {
  color: #67c23a;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

.add-button {
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 1000;
}
</style>

┌─────────────────────────────────────┐
│  📊 统计                  ⏰         │ ← 导航栏（标题+时间范围图标）
├─────────────────────────────────────┤
│  [本月]  [今年]  [全部]             │ ← 时间维度选项卡
│                                    │
│  ┌─────────────────────────────┐  │
│  │  支出分类占比                 │  │ ← 图表标题
│  │   ▦▦▦▦▦▦▦▦▦▦▦▦▦▦           │  │
│  │  ▦▦▦▦▦▦▦▦▦▦ 餐饮 35%       │  │ ← 主要图表（圆环/条形）
│  │  ▦▦▦▦▦▦ 交通 20%           │  │
│  │  ▦▦▦▦ 购物 15%             │  │
│  └─────────────────────────────┘  │
│                                    │
│  ┌─────────────────────────────┐  │
│  │  月度趋势                    │  │
│  │    ━━━━━━━━━━━━━━━━━━       │  │ ← 趋势图
│  │   支出 ━━ 收入              │  │
│  └─────────────────────────────┘  │
│                                    │
│  ┌─────────────────────────────┐  │
│  │  月度对比                    │  │
│  │    ███ ███ ███ ███         │  │ ← 对比柱状图
│  │  1月 2月 3月 4月           │  │
│  └─────────────────────────────┘  │
├─────────────────────────────────────┤
│ 首页 账单 记账 统计                  │ ← 底部导航栏（“统计”高亮）
└─────────────────────────────────────┘

src/
├── api/
│   ├── index.js          # API统一出口
│   ├── bill.js           # 账单API
│   ├── stats.js          # 统计API
│   ├── category.js       # 分类API
│   └── user.js           # 用户API
├── stores/
│   ├── bill.js           # 账单Store
│   ├── stats.js          # 统计Store
│   ├── category.js       # 分类Store
│   └── user.js           # 用户Store
├── utils/
│   ├── request.js        # 请求封装
│   ├── mock.js           # Mock数据生成
│   └── date.js           # 日期工具
└── views/                # 页面组件


我们按照之前的设计，个人记账本有四个主要页面：主页、记账页、账单列表页、统计分析页。我们将为每个页面定义具体功能和需要的数据接口，并使用mock数据模拟。
首先，我们定义需要的数据接口（使用json-server模拟）：
假设我们有一个账单（bills）资源，支持以下端点：
GET /bills 获取所有账单（支持查询参数筛选）
GET /bills/:id 获取单个账单
POST /bills 创建新账单
PUT /bills/:id 更新账单
DELETE /bills/:id 删除账单
此外，我们可能还需要一些统计接口，但为了简单，我们可以通过前端计算，或者使用json-server的筛选和聚合功能（但json-server不支持聚合，所以统计由前端计算）。
因此，我们只需要一个bills接口。
接下来，我们为每个页面详细说明功能以及需要调用的接口：
主页（HomeView）：
功能：
显示本月总支出、总收入、结余
显示本月消费分类占比（图表）
显示本月每日支出趋势（图表）
显示最近5条交易记录
需要的数据和接口调用：
a. 获取本月所有账单：GET /bills?date_gte=2024-02-01&date_lte=2024-02-29（假设本月是2024年2月）
然后前端计算总支出、总收入、结余。
b. 最近5条交易记录：GET /bills?sort=date&order=desc&_limit=5
记账页（AddBillView）：
功能：
表单输入：类型（收入/支出）、金额、分类、日期、备注
提交表单，保存账单
接口调用：
a. 添加账单：POST /bills
账单列表页（BillListView）：
功能：
显示所有账单列表，按日期分组（如今天、昨天、更早）
支持筛选：按月份、按类型（全部/支出/收入）、按分类
支持搜索（可选）
每条账单可编辑和删除
接口调用：
a. 获取所有账单（根据筛选条件）：GET /bills?筛选参数
例如：按月份筛选：GET /bills?date_gte=2024-02-01&date_lte=2024-02-29
按类型筛选：GET /bills?type=expense
组合筛选：GET /bills?date_gte=2024-02-01&date_lte=2024-02-29&type=expense
b. 删除账单：DELETE /bills/:id
c. 更新账单：PUT /bills/:id
统计分析页（AnalysisView）：
功能：
按时间维度（本月、今年、全部）显示统计图表
支出分类占比（饼图/圆环图）
月度趋势（折线图，显示支出和收入）
月度对比（柱状图，对比每个月的支出）
需要的数据和接口调用：
a. 根据时间维度获取账单数据，例如本月：GET /bills?date_gte=2024-02-01&date_lte=2024-02-29
今年：GET /bills?date_gte=2024-01-01&date_lte=2024-12-31
全部：GET /bills