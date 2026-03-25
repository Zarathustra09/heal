<script setup lang="ts">
import { heroTechBadges } from '@/data/homeData'
</script>

<template>
  <section id="hero" class="grid-bg">
    <div class="hero-orb orb-1"></div>
    <div class="hero-orb orb-2"></div>
    <div class="hero-orb orb-3"></div>

    <div class="hero-inner">
      <div id="hero-eyebrow" class="hero-eyebrow">&lt; Full Stack Developer / Philippines &gt;</div>
      <h1 id="hero-name" class="hero-name">
        <span>Joshua</span>
        <span>Pardo</span>
      </h1>
      <p id="hero-title" class="hero-title">
        Building <strong>real-world systems</strong> - From AR e-commerce to AI safety routing
      </p>
      <p id="hero-bio" class="hero-bio">
        Freelance full stack developer crafting modern web systems, business platforms, and data-driven applications. I turn complex requirements into clean, deployed solutions.
      </p>
      <div id="hero-btns" class="hero-btns">
        <a href="#projects" class="btn-primary">View Projects</a>
        <a href="https://github.com/Zarathustra09" target="_blank" rel="noreferrer" class="btn-ghost">GitHub Profile</a>
        <a href="#contact" class="btn-ghost">Contact Me</a>
      </div>
      <div id="hero-badges" class="hero-badges">
        <span v-for="badge in heroTechBadges" :key="badge" class="tech-badge">{{ badge }}</span>
      </div>
    </div>
  </section>
</template>

