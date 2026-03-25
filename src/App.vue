<script setup lang="ts">
import { RouterView } from 'vue-router'
import LayoutFooter from '@/components/layout/LayoutFooter.vue'
import LayoutHeader from '@/components/layout/LayoutHeader.vue'
</script>

<template>
  <LayoutHeader />
  <main class="app-main">
    <RouterView />
  </main>
  <LayoutFooter />
</template>

<style scoped>
.app-main {
  min-height: calc(100vh - 60px);
  padding-top: 60px;
}
</style>
