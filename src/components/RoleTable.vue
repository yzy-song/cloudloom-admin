<template>
  <v-data-table
    :headers="headers"
    :items="roles"
    :loading="loading"
    class="elevation-1"
  >
    <template #item.permissions="{ item }">
      <v-chip
        v-for="perm in item.permissions"
        :key="perm"
        color="success"
        class="ma-1"
        small
      >
        {{ perm }}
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
import type { Role } from '@/api/endpoints/role'

const props = defineProps<{
  roles: Role[]
  loading: boolean
}>()

const headers = [
  { title: 'ID', value: 'id' },
  { title: '角色名', value: 'name' },
  { title: '权限', value: 'permissions' },
  { title: '操作', value: 'actions', sortable: false },
]
</script>
