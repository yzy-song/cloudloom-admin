<!--
 * @Author: yzy
 * @Date: 2025-08-29 16:31:06
 * @LastEditors: yzy
 * @LastEditTime: 2025-08-29 18:06:49
-->
<template>
  <v-app>
    <v-navigation-drawer app v-model="drawer" color="primary" dark>
      <v-list>
        <v-list-item>
          <v-list-item-content>
            <v-list-item-title class="text-h6">Cloudloom Admin</v-list-item-title>
          </v-list-item-content>
        </v-list-item>
        <v-divider></v-divider>
        <v-list-item
          v-for="item in menuItems"
          :key="item.title"
          :to="item.route"
          link
        >
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar app color="white" elevate-on-scroll>
      <v-app-bar-nav-icon @click="drawer = !drawer" />
      <v-toolbar-title>Cloudloom 后台管理</v-toolbar-title>
      <v-spacer />
      <v-menu>
        <template #activator="{ props }">
          <v-btn icon v-bind="props">
            <v-icon>mdi-account-circle</v-icon>
          </v-btn>
        </template>
        <v-list>
          <v-list-item @click="goProfile">
            <v-list-item-icon>
              <v-icon color="primary">mdi-account</v-icon>
            </v-list-item-icon>
            <v-list-item-title>个人中心</v-list-item-title>
          </v-list-item>
          <v-divider />
          <v-list-item @click="logout">
            <v-list-item-icon>
              <v-icon color="error">mdi-logout</v-icon>
            </v-list-item-icon>
            <v-list-item-title>退出登录</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const drawer = ref(true)
const menuItems = [
  { title: '仪表盘', icon: 'mdi-view-dashboard', route: '/' },
  { title: '用户管理', icon: 'mdi-account-multiple', route: '/users' },
  { title: '产品管理', icon: 'mdi-tshirt-crew', route: '/products' },
  { title: '订单管理', icon: 'mdi-cart', route: '/orders' },
  { title: '权限管理', icon: 'mdi-shield-account', route: '/roles' },
  { title: '设置', icon: 'mdi-cog', route: '/settings' },
]

const auth = useAuthStore()
const user = auth.user
const router = useRouter()

const logout = async () => {
  await auth.logout()
  router.push('/login')
}

const goProfile = () => {
  router.push('/profile')
}
</script>

<style scoped>
.v-application {
  background: #f5f6fa;
}
</style>
