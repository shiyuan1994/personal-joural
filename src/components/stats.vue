<template>
  <div>
    <div>
    </div>
    <div>
      <el-card class="chart-card">
        <template #header>
          <h3>支出分类占比</h3>
          <el-button-group>
            <el-button>全部</el-button>
            <el-button>今日</el-button>
            <el-button>本周</el-button>
            <el-button>本月</el-button>
            <el-button>本年</el-button>
          </el-button-group>
        </template>
        <div id="pie-chart" style="height: 300px;"></div>
      </el-card>
      <el-card class="chart-card">
        <template #header>
          <h3>月度对比</h3>
        </template>
        <div id="pie-chart" style="height: 300px;"></div>
      </el-card>
      <el-card class="chart-card">
        <template #header>
          <h3>月度趋势</h3>
        </template>
        <div id="pie-chart" style="height: 300px;"></div>
      </el-card>
    </div>
  </div>
</template>