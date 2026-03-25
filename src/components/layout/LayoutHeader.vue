<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isHome = computed(() => route.path === '/')
</script>

<template>
  <header class="layout-header">
    <div class="layout-header-inner">
      <RouterLink to="/" class="brand">JP.</RouterLink>

      <nav class="layout-nav">
        <RouterLink to="/" class="layout-link">Home</RouterLink>
<!--        <RouterLink to="/projects/saktospace" class="layout-link">SaktoSpace</RouterLink>-->
        <a v-if="isHome" href="#projects" class="layout-link">Projects</a>
        <a v-if="isHome" href="#contact" class="layout-link">Contact</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.layout-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: 60px;
  border-bottom: 1px solid rgba(59, 130, 246, 0.15);
  background: rgba(8, 12, 20, 0.88);
  backdrop-filter: blur(16px);
}

.layout-header-inner {
  height: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  font-family: 'Syne', sans-serif;
  font-size: 1.1rem;
  font-weight: 800;
  text-decoration: none;
  background: linear-gradient(135deg, #3b82f6, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.layout-nav {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.layout-link {
  color: #94a3b8;
  text-decoration: none;
  font-family: 'DM Mono', monospace;
  font-size: 0.78rem;
  letter-spacing: 0.03em;
}

.layout-link:hover,
.router-link-active.layout-link {
  color: #3b82f6;
}
</style>

