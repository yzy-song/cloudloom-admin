<template>
  <v-data-table
    :headers="headers"
    :items="users"
    :loading="loading"
    class="elevation-1"
  >
    <template #item.roles="{ item }">
      <v-chip
        v-for="role in item.roles"
        :key="role"
        color="primary"
        class="ma-1"
        small
      >
        {{ role }}
      </v-chip>
    </template>
    <template #item.actions="{ item }">
      <v-btn icon @click="$emit('edit', item)">
        <v-icon>mdi-pencil</v-icon>
      </v-btn>
      <v-btn icon color="error" @click="$emit('delete', item)">
        <v-icon>mdi-delete</v-icon>
      </v-btn>
    </template>
  </v-data-table>
</template>

<script setup lang="ts">
import type { User } from '@/api/endpoints/user'

const props = defineProps<{
  users: User[]
  loading: boolean
}>()

const headers = [
  { title: 'ID', value: 'id' },
  { title: '姓名', value: 'name' },
  { title: '邮箱', value: 'email' },
  { title: '角色', value: 'roles' },
  { title: '操作', value: 'actions', sortable: false },
]
</script>
