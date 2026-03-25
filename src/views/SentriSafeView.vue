<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import aiCrimeMap from '@/assets/img/projects/sentrisafe/ai_crime_map.jpg'
import announcementManagement from '@/assets/img/projects/sentrisafe/announcement_management.jpg'
import approvalManagement from '@/assets/img/projects/sentrisafe/approval_management.jpg'
import crimeReportManagement from '@/assets/img/projects/sentrisafe/crime_report_management.jpg'
import dashboard from '@/assets/img/projects/sentrisafe/dashboard.jpg'
import roleManagement from '@/assets/img/projects/sentrisafe/role_management.jpg'
import { initSaktoSpaceAnimations } from '@/composables/useSaktoSpaceAnimations'

type Feature = {
  title: string
  description: string
  badge?: string
  image: string
}

const features: Feature[] = [
  {
    title: 'Operations Dashboard',
    description: 'Track crime report totals, failed login attempts, and system quick links from one command center.',
    badge: 'Dashboard',
    image: dashboard,
  },
  {
    title: 'AI Crime Map',
    description: 'View location-based crime reports in an embedded map interface for faster incident awareness.',
    badge: 'Map Intelligence',
    image: aiCrimeMap,
  },
  {
    title: 'Crime Report Management',
    description: 'Review and manage tabular crime report records with searchable operational history.',
    badge: 'Reports',
    image: crimeReportManagement,
  },
  {
    title: 'Approval Management',
    description: 'Handle registration requests and approve legitimate users before they access the ecosystem.',
    badge: 'User Access',
    image: approvalManagement,
  },
  {
    title: 'Role Management',
    description: 'Control role assignments so administrators can enforce the correct permissions for each account.',
    badge: 'RBAC',
    image: roleManagement,
  },
  {
    title: 'Announcement Management',
    description: 'Publish announcements from the web API admin panel to connected mobile application users.',
    badge: 'Broadcasts',
    image: announcementManagement,
  },
]

let cleanup: null | (() => void) = null
const selectedFeature = ref<Feature | null>(null)

const openPreview = (feature: Feature) => {
  selectedFeature.value = feature
  const modal = document.getElementById('sentri_preview_modal') as HTMLDialogElement | null
  modal?.showModal()
}

const closePreview = () => {
  const modal = document.getElementById('sentri_preview_modal') as HTMLDialogElement | null
  modal?.close()
}

onMounted(() => {
  cleanup = initSaktoSpaceAnimations()
})

onUnmounted(() => {
  cleanup?.()
})
</script>

<template>
  <div class="sentri-page">
    <section id="sentri-showcase" class="relative overflow-hidden px-4 py-16 md:py-20 lg:px-8" data-reveal-group>
      <div class="sentri-gradient sentri-gradient-top"></div>
      <div class="sentri-gradient sentri-gradient-bottom"></div>

      <div class="hero min-h-[62vh] rounded-2xl border border-amber-800/60 bg-slate-900/45 shadow-xl backdrop-blur-sm">
        <div class="hero-content w-full max-w-7xl flex-col gap-10 px-4 py-8 md:px-8 md:py-10 lg:flex-row lg:items-center lg:justify-between">
          <div class="w-full max-w-2xl space-y-4" data-reveal-text>
            <span class="badge badge-warning badge-outline">Crime Reporting Platform</span>
            <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100">Coordinate crime reporting operations with an API-first admin platform</h1>
            <p class="text-slate-300 md:text-lg">SentriSafe powers backend workflows while the mobile application delivers the experience to field users.</p>
            <div class="divider divider-start my-1 text-slate-400">Public Safety Ops</div>
            <p class="text-sm md:text-base text-slate-400">
              This case study demonstrates how the web API dashboard manages reports, approvals, announcements, and role governance for a crime reporting ecosystem.
            </p>
            <div class="pt-2 flex flex-wrap gap-3">
              <a href="https://sentrisafe.net" target="_blank" rel="noopener noreferrer" class="btn btn-warning shadow-lg text-slate-900">
                Visit SentriSafe
              </a>
              <a href="#platform-features" class="btn btn-outline">View Features</a>
            </div>
          </div>

          <div class="mockup-window w-full max-w-3xl rounded-2xl border border-amber-800/60 bg-slate-900/65 shadow-xl" data-reveal-text>
            <div class="model-panel p-3 md:p-4">
              <img
                :src="aiCrimeMap"
                alt="SentriSafe AI Crime Map module"
                class="sentri-hero-image"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="platform-features" class="px-4 pb-16 md:pb-20 lg:px-8" data-reveal-group>
      <div class="max-w-7xl mx-auto mb-7" data-reveal-text>
        <h2 class="text-2xl md:text-4xl font-bold text-slate-100">Platform Features</h2>
        <p class="mt-2 text-slate-400">Backend modules that keep crime report operations traceable, secure, and actionable.</p>
      </div>
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <article
          v-for="feature in features"
          :key="feature.title"
          class="card sentri-card rounded-2xl overflow-hidden cursor-pointer"
          data-reveal-card
          data-hover-lift
          @click="openPreview(feature)"
        >
          <figure class="sentri-card-figure overflow-hidden">
            <img
              :src="feature.image"
              :alt="feature.title"
              loading="lazy"
              class="feature-image h-56 w-full object-cover rounded-2xl"
            />
          </figure>
          <div class="card-body p-5 gap-3">
            <div class="flex items-center justify-between gap-3">
              <h3 class="card-title text-lg leading-tight text-slate-100">{{ feature.title }}</h3>
              <span v-if="feature.badge" class="badge badge-warning badge-outline sentri-badge">{{ feature.badge }}</span>
            </div>
            <p class="text-slate-400 text-sm leading-relaxed">{{ feature.description }}</p>
            <div class="card-actions justify-end pt-1">
              <span class="btn btn-sm btn-outline sentri-preview-btn">Preview</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <dialog id="sentri_preview_modal" class="modal">
      <div class="modal-box max-w-5xl p-0 rounded-2xl bg-slate-900 border border-amber-800/60">
        <figure class="max-h-[70vh] overflow-hidden">
          <img v-if="selectedFeature" :src="selectedFeature.image" :alt="selectedFeature.title" class="w-full object-cover rounded-t-2xl" />
        </figure>
        <div class="p-5">
          <div class="flex items-center gap-3">
            <h3 class="font-bold text-xl">{{ selectedFeature?.title }}</h3>
            <span v-if="selectedFeature?.badge" class="badge badge-warning badge-outline">{{ selectedFeature.badge }}</span>
          </div>
          <p class="text-slate-300 mt-2">{{ selectedFeature?.description }}</p>
          <div class="mt-4 flex flex-wrap gap-3">
            <a href="https://sentrisafe.net" target="_blank" rel="noopener noreferrer" class="btn btn-warning btn-sm text-slate-900">Visit sentrisafe.net</a>
            <button class="btn btn-ghost btn-sm" @click="closePreview">Close</button>
          </div>
        </div>
      </div>
      <form method="dialog" class="modal-backdrop" @submit.prevent="closePreview">
        <button>close</button>
      </form>
    </dialog>
  </div>
</template>

<style scoped>
.sentri-page {
  background: radial-gradient(circle at top, #24170a 0%, #120b05 45%, #0a0603 100%);
  color: #e2e8f0;
  min-height: 100%;
}

[data-reveal-text],
[data-reveal-card] {
  opacity: 0;
  transform: translateY(24px) scale(0.98);
}

.sentri-card {
  position: relative;
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.84) 0%, rgba(15, 23, 42, 0.62) 100%),
    linear-gradient(120deg, rgba(245, 158, 11, 0.12) 0%, rgba(251, 191, 36, 0.05) 100%);
  border: 1px solid rgba(245, 158, 11, 0.3);
  box-shadow: 0 10px 26px rgba(2, 6, 23, 0.42);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  overflow: hidden;
}

.sentri-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, rgba(251, 191, 36, 0.8), rgba(245, 158, 11, 0.45));
  opacity: 0.65;
}

.sentri-card:hover {
  border-color: rgba(251, 191, 36, 0.55);
}

.sentri-card-figure {
  padding: 0.85rem 0.85rem 0;
}

.sentri-gradient {
  position: absolute;
  border-radius: 9999px;
  filter: blur(56px);
  pointer-events: none;
  z-index: 0;
}

.sentri-gradient-top {
  top: -120px;
  right: -80px;
  width: 280px;
  height: 280px;
  background: rgba(245, 158, 11, 0.2);
}

.sentri-gradient-bottom {
  bottom: -120px;
  left: -80px;
  width: 260px;
  height: 260px;
  background: rgba(251, 191, 36, 0.16);
}

.hero {
  position: relative;
  z-index: 1;
}

.model-panel {
  border: 1px solid rgba(245, 158, 11, 0.3);
  border-radius: 1rem;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.74), rgba(15, 23, 42, 0.58));
}

.sentri-hero-image {
  width: 100%;
  height: 360px;
  object-fit: cover;
  border-radius: 1rem;
  border: 1px solid rgba(251, 191, 36, 0.28);
}

@media (max-width: 767px) {
  .sentri-hero-image {
    height: 290px;
  }
}

.feature-image {
  border: 1px solid rgba(148, 163, 184, 0.2);
  transition: transform 0.35s ease, filter 0.35s ease;
}

.sentri-card:hover .feature-image {
  transform: scale(1.045);
  filter: brightness(1.05);
}

.sentri-badge {
  border-color: rgba(251, 191, 36, 0.45);
  color: #fcd34d;
  background: rgba(146, 64, 14, 0.2);
}

.sentri-preview-btn {
  border-color: rgba(251, 191, 36, 0.35);
  color: #fde68a;
}

.sentri-preview-btn:hover {
  border-color: rgba(251, 191, 36, 0.75);
  background: rgba(146, 64, 14, 0.28);
}
</style>

