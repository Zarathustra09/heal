<script setup lang="ts">
import { repos } from '@/data/homeData'
</script>

<template>
  <section id="github">
    <div class="container">
      <div class="section-label reveal">Open Source</div>
      <h2 class="section-title reveal">GitHub Repositories</h2>
      <p class="section-desc reveal" style="margin-bottom: 3rem;">
        A selection of public repositories - pinned projects and recent work from 68+ repositories.
      </p>

      <div id="github-grid" class="github-grid">
        <a v-for="repo in repos" :key="repo.name" :href="repo.href" target="_blank" rel="noreferrer" class="repo-card">
          <div class="repo-top">
            <span v-if="repo.pinned" style="font-family: 'DM Mono', monospace; font-size: 0.75rem; color: #3b82f6;">Pinned</span>
            <span v-if="repo.stars" style="display: flex; align-items: center; gap: 0.3rem; font-family: 'DM Mono', monospace; font-size: 0.7rem; color: #64748b;">
              Star {{ repo.stars }}
            </span>
          </div>
          <div class="repo-name">{{ repo.name }}</div>
          <div class="repo-desc">{{ repo.description }}</div>
          <div class="repo-meta">
            <span class="repo-lang"><span class="lang-dot" :style="{ background: repo.color }"></span>{{ repo.language }}</span>
          </div>
        </a>
      </div>

      <div style="text-align: center; margin-top: 2.5rem;" class="reveal">
        <a href="https://github.com/Zarathustra09?tab=repositories" target="_blank" rel="noreferrer" class="btn-ghost" style="display: inline-flex; align-items: center; gap: 0.5rem;">
          View All 100+ Repositories ->
        </a>
      </div>
    </div>
  </section>
</template>
