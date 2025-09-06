<!--
 * @Author: yzy
 * @Date: 2025-08-29 17:48:55
 * @LastEditors: yzy
 * @LastEditTime: 2025-08-29 17:57:46
-->
<template>
  <v-container>
    <v-row>
      <v-col>
        <v-card>
          <v-card-title>
            用户管理
            <v-spacer />
            <v-btn color="primary" @click="openAddUser">新增用户</v-btn>
          </v-card-title>
          <UserTable
            :users="users"
            :loading="loading"
            @edit="editUser"
            @delete="deleteUser"
          />
        </v-card>
      </v-col>
    </v-row>
    <!-- 新增/编辑用户弹窗 -->
    <v-dialog v-model="dialog" max-width="500">
      <v-card>
        <v-card-title>{{ editingUser ? '编辑用户' : '新增用户' }}</v-card-title>
        <v-card-text>
          <v-text-field v-model="form.name" label="姓名" />
          <v-text-field v-model="form.email" label="邮箱" />
          <!-- 角色选择可用多选下拉 -->
          <v-select
            v-model="form.roles"
            :items="roleOptions"
            label="角色"
            multiple
            chips
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="closeDialog">取消</v-btn>
          <v-btn color="primary" @click="saveUser">保存</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import UserTable from '@/components/UserTable.vue'
import { getUsers, createUser, updateUser, deleteUser as apiDeleteUser } from '@/api/endpoints/user'
import type { User } from '@/api/endpoints/user'

const users = ref<User[]>([])
const loading = ref(false)
const dialog = ref(false)
const editingUser = ref<User | null>(null)
const form = ref<{ name: string; email: string; roles: string[] }>({ name: '', email: '', roles: [] })
const roleOptions = ['super_admin', 'admin', 'staff', 'customer'] // 可从API获取

const fetchUsers = async () => {
  loading.value = true
  users.value = await getUsers().then(res => res.data)
  loading.value = false
}

function openAddUser() {
  editingUser.value = null
  form.value = { name: '', email: '', roles: [] }
  dialog.value = true
}
function editUser(user: User) {
  editingUser.value = user
  form.value = { name: user.name, email: user.email, roles: [...user.roles] }
  dialog.value = true
}
async function saveUser() {
  loading.value = true
  if (editingUser.value) {
    await updateUser(editingUser.value.id, form.value)
  } else {
    await createUser(form.value)
  }
  dialog.value = false
  await fetchUsers()
  loading.value = false
}
async function deleteUser(user: User) {
  loading.value = true
  await apiDeleteUser(user.id)
  await fetchUsers()
  loading.value = false
}
function closeDialog() {
  dialog.value = false
}

onMounted(fetchUsers)
</script>
