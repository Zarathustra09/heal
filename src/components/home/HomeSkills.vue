<script setup lang="ts">
import { skillGroups } from '@/data/homeData'
</script>

<template>
  <section id="skills">
    <div class="container">
      <div class="section-label reveal">Expertise</div>
      <h2 class="section-title reveal">Tech Stack</h2>
      <div class="divider-line reveal"></div>

      <div class="skills-grid">
        <div v-for="group in skillGroups" :key="group.group" class="reveal">
          <div class="skill-group-label">{{ group.group }}</div>
          <div class="skill-badges">
            <span v-for="badge in group.badges" :key="`${group.group}-${badge.text}`" class="skill-badge" :class="badge.tone">
              {{ badge.text }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

