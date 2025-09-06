<!-- filepath: d:\workspace\yzy_Vue\cloudloom-admin\src\pages\login.vue -->
<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card>
          <v-card-title class="justify-center">
            <span v-if="mode === 'login'">登录</span>
            <span v-else>注册</span>
          </v-card-title>
          <v-card-text>
            <v-form @submit.prevent="mode === 'login' ? onLogin() : onRegister()">
              <v-text-field
                v-if="mode === 'register'"
                v-model="registerForm.username"
                label="用户名"
                required
                prepend-inner-icon="mdi-account"
              />
              <v-text-field
                v-model="identifierOrEmail"
                :label="mode === 'login' ? '用户名或邮箱' : '邮箱'"
                required
                prepend-inner-icon="mdi-email"
              />
              <v-text-field
                v-model="password"
                label="密码"
                type="password"
                required
                prepend-inner-icon="mdi-lock"
              />
              <v-text-field
                v-if="mode === 'register'"
                v-model="registerForm.confirmPassword"
                label="确认密码"
                type="password"
                required
                prepend-inner-icon="mdi-lock-check"
              />
              <v-checkbox
                v-if="mode === 'login'"
                v-model="loginForm.remember"
                label="记住我"
              />
              <v-btn
                :loading="auth.loading"
                color="primary"
                type="submit"
                block
                class="mt-2"
              >
                {{ mode === 'login' ? '登录' : '注册' }}
              </v-btn>
              <v-alert
                v-if="auth.error"
                type="error"
                class="mt-2"
                dense
              >
                {{ auth.error }}
              </v-alert>
            </v-form>
            <div class="text-center mt-4">
              <v-btn text @click="toggleMode">
                {{ mode === 'login' ? '没有账号？注册' : '已有账号？登录' }}
              </v-btn>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()
const mode = ref<'login' | 'register'>('login')

const identifierOrEmail = computed({
  get() {
    return mode.value === 'login' ? loginForm.identifier : registerForm.email
  },
  set(val: string) {
    if (mode.value === 'login') {
      loginForm.identifier = val
    } else {
      registerForm.email = val
    }
  }
})

const password = computed({
  get() {
    return mode.value === 'login' ? loginForm.password : registerForm.password
  },
  set(val: string) {
    if (mode.value === 'login') {
      loginForm.password = val
    } else {
      registerForm.password = val
    }
  }
})

const loginForm = reactive({
  identifier: '',
  password: '',
  remember: true,
})

const registerForm = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
})

const toggleMode = () => {
  mode.value = mode.value === 'login' ? 'register' : 'login'
  auth.error = null
}

const onLogin = async () => {
  const res = await auth.login(loginForm)
  if (res.success) {
    router.push('/')
  }
}

const onRegister = async () => {
  const res = await auth.register(registerForm)
  if (res.success) {
    mode.value = 'login'
    // 注册成功自动填充邮箱到登录框
    loginForm.identifier = registerForm.email
    loginForm.password = ''
    auth.error = null
  }
}
</script>
