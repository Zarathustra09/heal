<script setup lang="ts">
import { computed } from 'vue'
import { projects } from '@/data/homeData'

const getInternalProjectRoute = (projectName: string) => {
  const normalizedName = projectName.toLowerCase()

  if (normalizedName.includes('saktospace')) return '/projects/saktospace'
  if (normalizedName.includes('sentrisafe')) return '/projects/sentrisafe'
  if (normalizedName.includes('alberto mansion')) return '/projects/alberto-mansion'

  return null
}

const decoratedProjects = computed(() =>
  projects.map((project) => {
    const route = getInternalProjectRoute(project.name)

    return {
      ...project,
      isInternal: Boolean(route),
      to: route,
    }
  }),
)
</script>

<template>
  <section id="projects">
    <div class="container">
      <div class="section-label reveal">Featured Work</div>
      <h2 class="section-title reveal">Deployed Client Projects</h2>
      <p class="section-desc reveal" style="margin-bottom: 3rem;">
        Real systems, real clients, real deployments - spanning museum management, AR shopping, AI safety routing, and hospitality.
      </p>

      <div id="projects-grid" class="projects-grid">
        <component
          :is="project.isInternal ? 'RouterLink' : 'a'"
          v-for="project in decoratedProjects"
          :key="project.name"
          :to="project.isInternal ? project.to : undefined"
          :href="project.isInternal ? undefined : project.href"
          :target="project.isInternal ? undefined : '_blank'"
          :rel="project.isInternal ? undefined : 'noreferrer'"
          class="project-card"
        >
          <div class="project-preview" :style="{ background: project.previewBackground }">
            <div class="project-preview-fallback">
              <div class="project-icon" :style="{ background: project.iconBackground }">{{ project.icon }}</div>
              <div style="color: #e2e8f0; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.95rem;">{{ project.previewName }}</div>
              <div class="preview-label">{{ project.previewLabel }}</div>
            </div>
          </div>
          <div class="project-gradient-bar" :style="{ background: project.gradientBar }"></div>
          <div class="project-body">
            <div class="project-meta">
              <span class="project-type">{{ project.type }}</span>
              <span class="project-live-dot"><span class="live-dot"></span>Live</span>
            </div>
            <div class="project-name">{{ project.name }}</div>
            <p class="project-desc">{{ project.description }}</p>
            <div class="project-tags">
              <span v-for="tag in project.tags" :key="`${project.name}-${tag}`" class="project-tag">{{ tag }}</span>
            </div>
            <span class="project-link">{{ project.isInternal ? 'View Case Study ->' : 'View Live ->' }}</span>
          </div>
        </component>
      </div>
    </div>
  </section>
</template>

