<script setup lang="ts">
import { aboutBadges, aboutHighlights } from '@/data/homeData'
</script>

<template>
  <section id="about">
    <div class="container">
      <div class="about-grid">
        <div id="about-visual" class="about-visual reveal">
          <div class="profile-card">
            <div class="float-shape fs1"></div>
            <div class="float-shape fs2"></div>
            <div class="float-shape fs3"></div>
            <div class="avatar-ring">
              <div class="avatar-inner">JP</div>
            </div>
            <div class="profile-name">Joshua Pardo</div>
            <div class="profile-role">FULL STACK DEVELOPER</div>
            <div class="status-dot">
              <div class="dot"></div>
              Available for freelance
            </div>
            <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap; justify-content: center;">
              <span class="a-badge blue">Philippines</span>
              <span class="a-badge green">3+ yrs</span>
            </div>
          </div>
        </div>

        <div class="about-content">
          <div class="section-label reveal">About Me</div>
          <h2 class="section-title reveal">Freelance Dev<br />Building Real Solutions</h2>
          <div class="divider-line reveal"></div>
          <p class="about-bio reveal">
            I'm Joshua Pardo, a freelance full stack developer based in the Philippines with hands-on experience building production-grade web systems across diverse industries - from cultural heritage platforms to augmented reality e-commerce. I specialize in end-to-end development: from backend architecture to polished frontends.
          </p>
          <ul id="about-list" class="about-highlights">
            <li v-for="item in aboutHighlights" :key="item">{{ item }}</li>
          </ul>
          <div class="about-badges reveal">
            <span v-for="badge in aboutBadges" :key="badge.text" class="a-badge" :class="badge.tone">{{ badge.text }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

