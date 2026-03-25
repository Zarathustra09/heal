<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import HomeAbout from '@/components/home/HomeAbout.vue'
import HomeContact from '@/components/home/HomeContact.vue'
import HomeGithub from '@/components/home/HomeGithub.vue'
import HomeHero from '@/components/home/HomeHero.vue'
import HomeProjects from '@/components/home/HomeProjects.vue'
import HomeSkills from '@/components/home/HomeSkills.vue'
import { initHomeAnimations } from '@/composables/useHomeAnimations'

let cleanupAnimations: null | (() => void) = null

onMounted(() => {
  cleanupAnimations = initHomeAnimations()
})

onUnmounted(() => {
  cleanupAnimations?.()
})
</script>

<template>
  <div class="lang-colors">
    <div id="progress-bar"></div>
    <HomeHero />
    <HomeAbout />
    <HomeProjects />
    <HomeGithub />
    <HomeSkills />
    <HomeContact />
  </div>
</template>
