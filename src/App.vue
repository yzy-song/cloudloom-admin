<template>
  <v-app>
    <router-view />
  </v-app>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'

onMounted(() => {
  document.title = import.meta.env.VITE_APP_TITLE || 'Cloudloom Admin'
})
</script>
