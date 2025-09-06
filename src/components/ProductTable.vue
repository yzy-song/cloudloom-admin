<template>
  <v-data-table
    :headers="headers"
    :items="products"
    :loading="loading"
    class="elevation-1"
  >
    <template #item.images="{ item }">
      <v-avatar size="36" v-if="item.images && item.images.length > 0">
        <img :src="item.images[0]" alt="产品图片" />
      </v-avatar>
      <span v-else>无图</span>
    </template>
    <template #item.actions="{ item }">
      <v-btn icon="mdi-pencil" variant="text" @click="$emit('edit', item)"></v-btn>
      <v-btn icon="mdi-delete" variant="text" color="error" @click="$emit('delete', item)"></v-btn>
    </template>
  </v-data-table>
</template>

<script setup lang="ts">
import type { Product } from '@/api/endpoints/product'

defineProps<{
  products: Product[]
  loading: boolean
}>()

// **【修正2】** 表头的 key 必须与 Product 接口的属性名 (camelCase) 匹配
const headers = [
  { title: 'ID', key: 'id', align: 'start' },
  { title: '名称', key: 'title' },
  { title: '朝代', key: 'dynasty' },
  { title: '价格', key: 'price' },
  { title: '库存', key: 'stockQuantity' }, // 使用 stockQuantity
  { title: '图片', key: 'images', sortable: false },
  { title: '操作', key: 'actions', sortable: false },
] as const
</script>
