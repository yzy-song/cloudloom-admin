<template>
  <v-row>
    <v-col cols="12" md="3">
      <v-card color="primary" dark>
        <v-card-title>今日预约</v-card-title>
        <v-card-text class="text-h4">12</v-card-text>
      </v-card>
    </v-col>
    <v-col cols="12" md="3">
      <v-card color="success" dark>
        <v-card-title>本月订单</v-card-title>
        <v-card-text class="text-h4">98</v-card-text>
      </v-card>
    </v-col>
    <v-col cols="12" md="3">
      <v-card color="info" dark>
        <v-card-title>新客户</v-card-title>
        <v-card-text class="text-h4">7</v-card-text>
      </v-card>
    </v-col>
    <v-col cols="12" md="3">
      <v-card color="warning" dark>
        <v-card-title>待处理反馈</v-card-title>
        <v-card-text class="text-h4">3</v-card-text>
      </v-card>
    </v-col>
  </v-row>
  <v-row>
    <v-col cols="12">
      <v-card>
        <v-card-title>预约趋势</v-card-title>
        <v-card-text>
          <!-- 这里可集成 ECharts 或 Chart.js 图表 -->
          <div style="height:200px;display:flex;align-items:center;justify-content:center;color:#aaa;">
            图表占位
          </div>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>
