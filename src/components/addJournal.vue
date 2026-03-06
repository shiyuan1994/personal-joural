<!-- src/views/AddBill.vue -->
<template>
  <el-drawer
    v-model="drawerVisible"
    title="添加账单"
    direction="rtl"
    size="400px"
    @close="resetForm"
  >
    <el-form 
      ref="formRef"
      :model="formData" 
      :rules="rules" 
      label-width="80px"
      label-position="top"
    >
      <el-form-item label="类型" prop="type">
        <el-radio-group v-model="formData.type" class="type-radio-group">
          <el-radio-button label="expense">支出</el-radio-button>
          <el-radio-button label="income">收入</el-radio-button>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="金额" prop="amount">
        <el-input-number
          v-model="formData.amount"
          :precision="2"
          :step="0.01"
          :min="0.01"
          :max="999999"
          placeholder="请输入金额"
          style="width: 100%"
        >
          <template #prefix>¥</template>
        </el-input-number>
      </el-form-item>

      <el-form-item label="分类" prop="category">
        <div class="category-grid">
          <div
            v-for="category in filteredCategories"
            :key="category.id"
            :class="['category-item', { active: formData.category === category.id }]"
            @click="formData.category = category.id"
          >
            <span class="category-icon">{{ category.icon }}</span>
            <span class="category-name">{{ category.name }}</span>
          </div>
        </div>
      </el-form-item>

      <el-form-item label="日期" prop="date">
        <el-date-picker
          v-model="formData.date"
          type="date"
          placeholder="选择日期"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="备注" prop="remark">
        <el-input
          v-model="formData.remark"
          placeholder="请输入备注"
          :rows="3"
          type="textarea"
        />
      </el-form-item>

      <el-form-item>
        <el-button type="primary" @click="submitForm" :loading="loading">
          保存
        </el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useBillStore } from '@/stores/bill'
import { useCategoryStore } from '@/stores/category'

const props = defineProps({
  visible: Boolean
})

const emit = defineEmits(['update:visible', 'success'])

const drawerVisible = computed({
  get: () => props.visible,
  set: (value) => emit('update:visible', value)
})

const billStore = useBillStore()
const categoryStore = useCategoryStore()
const loading = ref(false)

// 表单数据
const formData = ref({
  type: 'expense',
  amount: null,
  category: '',
  date: new Date().toISOString().split('T')[0], // 默认今天
  remark: '',
  paymentMethod: 'wechat' // 可以添加支付方式选择
})

// 表单验证规则
const rules = {
  amount: [
    { required: true, message: '请输入金额', trigger: 'blur' },
    { type: 'number', min: 0.01, message: '金额必须大于0', trigger: 'blur' }
  ],
  category: [
    { required: true, message: '请选择分类', trigger: 'change' }
  ],
  date: [
    { required: true, message: '请选择日期', trigger: 'change' }
  ]
}

// 计算属性：根据类型过滤分类
const filteredCategories = computed(() => {
  return categoryStore.categories.filter(cat => cat.type === formData.value.type)
})

// 提交表单
const submitForm = async () => {
  loading.value = true
  try {
    await billStore.addBill({
      ...formData.value,
      userId: 1, // 当前用户ID（在真实项目中从登录状态获取）
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    
    ElMessage.success('添加成功！')
    emit('success') // 触发成功事件
    drawerVisible.value = false
    resetForm()
  } catch (error) {
    console.error('添加账单失败:', error)
    ElMessage.error('添加失败，请重试')
  } finally {
    loading.value = false
  }
}

// 重置表单
const resetForm = () => {
  formData.value = {
    type: 'expense',
    amount: null,
    category: '',
    date: new Date().toISOString().split('T')[0],
    remark: '',
    paymentMethod: 'wechat'
  }
}

// 初始化时获取分类数据
onMounted(async () => {
  try {
    await categoryStore.fetchCategories()
    // 设置默认分类
    if (filteredCategories.value.length > 0) {
      formData.value.category = filteredCategories.value[0].id
    }
  } catch (error) {
    console.error('加载分类失败:', error)
  }
})
</script>

<style scoped>
.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-top: 8px;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 8px;
  border: 1px solid #dcdfe6;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.category-item:hover {
  border-color: #409eff;
  background-color: #ecf5ff;
}

.category-item.active {
  border-color: #409eff;
  background-color: #409eff;
  color: white;
}

.category-icon {
  font-size: 24px;
  margin-bottom: 4px;
}

.category-name {
  font-size: 12px;
}

.type-radio-group {
  width: 100%;
  display: flex;
}

.type-radio-group :deep(.el-radio-button) {
  flex: 1;
}

.type-radio-group :deep(.el-radio-button__inner) {
  width: 100%;
}
</style>