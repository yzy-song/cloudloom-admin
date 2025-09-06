<!--
 * @Author: yzy
 * @Date: 2025-08-29 17:49:19
 * @LastEditors: yzy
 * @LastEditTime: 2025-08-29 18:02:42
-->
<template>
  <v-container>
    <v-row>
      <v-col>
        <v-card>
          <v-card-title>
            角色与权限管理
            <v-spacer />
            <v-btn color="primary" @click="openAddRole">新增角色</v-btn>
          </v-card-title>
          <RoleTable
            :roles="roles"
            :loading="loading"
            @edit="editRole"
            @delete="deleteRole"
          />
        </v-card>
      </v-col>
    </v-row>
    <!-- 新增/编辑角色弹窗 -->
    <v-dialog v-model="dialog" max-width="500">
      <v-card>
        <v-card-title>{{ editingRole ? '编辑角色' : '新增角色' }}</v-card-title>
        <v-card-text>
          <v-text-field v-model="form.name" label="角色名" :rules="[v => !!v || '角色名必填']" />
          <v-select
            v-model="form.permissions"
            :items="permissionOptions"
            item-title="name"
            item-value="name"
            label="权限"
            multiple
            chips
            :loading="permLoading"
            :rules="[v => v.length > 0 || '至少选择一个权限']"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn text @click="closeDialog">取消</v-btn>
          <v-btn color="primary" @click="saveRole">保存</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import RoleTable from '@/components/RoleTable.vue'
import {
  getRoles,
  createRole,
  updateRole,
  deleteRole as apiDeleteRole,
  type Role
} from '@/api/endpoints/role'
import { getPermissions, type Permission } from '@/api/endpoints/permission'

interface RoleForm {
  name: string
  permissions: string[]
}

const roles = ref<any[]>([])
const loading = ref(false)
const dialog = ref(false)
const editingRole = ref<any | null>(null)
const form = ref<RoleForm>({ name: '', permissions: [] })

const permissionOptions = ref<Permission[]>([])
const permLoading = ref(false)

const fetchRoles = async () => {
  loading.value = true
  roles.value = await getRoles().then(res => res.data)
  loading.value = false
}

const fetchPermissions = async () => {
  permLoading.value = true
  permissionOptions.value = await getPermissions().then(res => res.data)
  permLoading.value = false
}

function openAddRole() {
  editingRole.value = null
  form.value = { name: '', permissions: [] }
  dialog.value = true
}
function editRole(role: any) {
  editingRole.value = role
  form.value = { name: role.name, permissions: [...role.permissions] }
  dialog.value = true
}
async function saveRole() {
  loading.value = true
  if (editingRole.value) {
    // 修改角色
    await updateRole(editingRole.value.id, form.value)
  } else {
    // 创建角色
    await createRole(form.value)
  }
  dialog.value = false
  await fetchRoles()
  loading.value = false
}
async function deleteRole(role: Role) {
  loading.value = true
  await apiDeleteRole(role.id)
  await fetchRoles()
  loading.value = false
}
function closeDialog() {
  dialog.value = false
}

onMounted(() => {
  fetchRoles()
  fetchPermissions()
})
</script>
