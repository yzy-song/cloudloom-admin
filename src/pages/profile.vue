<!--
 * @Author: yzy
 * @Date: 2025-08-30 16:48:29
 * @LastEditors: yzy
 * @LastEditTime: 2025-08-30 16:52:18
-->
<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="6">
        <v-card>
          <v-card-title>个人中心</v-card-title>
          <v-card-text>
            <v-form @submit.prevent="onSave">
              <div class="d-flex align-center mb-4">
                <v-avatar size="80">
                  <img :src="form.avatar || defaultAvatar" alt="头像" />
                </v-avatar>
                <v-file-input
                  class="ml-4"
                  accept="image/*"
                  label="更换头像"
                  @change="onAvatarChange"
                  hide-details
                  dense
                />
              </div>
              <v-text-field v-model="form.nickname" label="昵称" required />
              <v-text-field v-model="form.email" label="邮箱" required />
              <v-text-field v-model="form.phone" label="手机号" />
              <!-- <v-textarea v-model="form.bio" label="简介" rows="2" /> -->
              <v-btn color="primary" type="submit" :loading="loading" class="mt-4">保存修改</v-btn>
              <v-btn text class="ml-2" @click="showPwdDialog = true">修改密码</v-btn>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
    <!-- 修改密码弹窗 -->
    <v-dialog v-model="showPwdDialog" max-width="400">
      <v-card>
        <v-card-title>修改密码</v-card-title>
        <v-card-text>
          <v-form @submit.prevent="onChangePassword">
            <v-text-field v-model="pwdForm.oldPassword" label="原密码" type="password" required />
            <v-text-field v-model="pwdForm.newPassword" label="新密码" type="password" required />
            <v-text-field v-model="pwdForm.confirmPassword" label="确认新密码" type="password" required />
            <v-btn color="primary" type="submit" :loading="pwdLoading" class="mt-2">确认修改</v-btn>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { uploadFiles } from '@/api/endpoints/upload'
import { logger } from '@/utils/logger'

const auth = useAuthStore()
const loading = ref(false)
const showPwdDialog = ref(false)
const pwdLoading = ref(false)
const defaultAvatar = '/default-avatar.png'

const form = ref({
  username: auth.user?.username || '',
  avatar: auth.user?.avatar || '',
  nickname: auth.user?.nickName || '',
  email: auth.user?.email || '',
  phone: auth.user?.phone || '',
  // bio: auth.user?.bio || '',
})

const pwdForm = ref({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const onAvatarChange = async (files: File[]) => {
  if (!files || files.length === 0) return
  const file = files[0]
  const res = await uploadFiles([file], 'avatar')
  logger.info('上传头像结果', res)
  // if (res.data) {
  //   form.value.avatar = res.data
  // }
}

const onSave = async () => {
  loading.value = true
  const res = await auth.updateProfile(form.value)
  loading.value = false
  // 可加提示
}
const onChangePassword = async () => {
  if (pwdForm.value.newPassword !== pwdForm.value.confirmPassword) {
    // 可加提示
    return
  }
  pwdLoading.value = true
  // 调用修改密码API
  // await api.changePassword(pwdForm.value)
  pwdLoading.value = false
  showPwdDialog.value = false
}
</script>
