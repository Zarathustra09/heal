<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import artifactManagement from '@/assets/img/projects/alberto/artifact_management.jpg'
import dashboard from '@/assets/img/projects/alberto/dashboard.jpg'
import eventManagement from '@/assets/img/projects/alberto/event_management.jpg'
import galleryManagement from '@/assets/img/projects/alberto/gallery_management.jpg'
import guestEvent from '@/assets/img/projects/alberto/guest_event.jpg'
import guestGallery from '@/assets/img/projects/alberto/guest_gallery.jpg'
import landingPage from '@/assets/img/projects/alberto/landing_page.jpg'
import reservationManagement from '@/assets/img/projects/alberto/reservation_management.jpg'
import { initSaktoSpaceAnimations } from '@/composables/useSaktoSpaceAnimations'

type Feature = {
  title: string
  description: string
  badge?: string
  image: string
}

const features: Feature[] = [
  {
    title: 'Museum Dashboard',
    description: 'Monitor overall statistics including age and gender demographics, visit-range filtering, and report generation.',
    badge: 'Analytics',
    image: dashboard,
  },
  {
    title: 'Reservation Management',
    description: 'Manage reservation schedules and keep visitor bookings organized across museum operations.',
    badge: 'Reservations',
    image: reservationManagement,
  },
  {
    title: 'Event Management',
    description: 'Create and manage upcoming or ongoing museum events so guests always see what is happening next.',
    badge: 'Events',
    image: eventManagement,
  },
  {
    title: 'Artifact Management',
    description: 'Maintain the catalog of artifacts and historically significant items preserved by the museum.',
    badge: 'Collections',
    image: artifactManagement,
  },
  {
    title: 'Gallery Management',
    description: 'Update the gallery assets and control the images shown to visitors in the public gallery sections.',
    badge: 'CMS',
    image: galleryManagement,
  },
  {
    title: 'Guest Events View',
    description: 'Provide guests with a clear events page to browse upcoming and ongoing museum activities.',
    badge: 'Guest Portal',
    image: guestEvent,
  },
  {
    title: 'Guest Gallery View',
    description: 'Display curated museum images in a guest-friendly gallery experience.',
    badge: 'Public Gallery',
    image: guestGallery,
  },
  {
    title: 'Landing Page Experience',
    description: 'Present the mansion, historical stories, and featured artifacts in the initial visitor-facing website view.',
    badge: 'Showcase',
    image: landingPage,
  },
]

let cleanup: null | (() => void) = null
const selectedFeature = ref<Feature | null>(null)

const openPreview = (feature: Feature) => {
  selectedFeature.value = feature
  const modal = document.getElementById('alberto_preview_modal') as HTMLDialogElement | null
  modal?.showModal()
}

const closePreview = () => {
  const modal = document.getElementById('alberto_preview_modal') as HTMLDialogElement | null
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
  <div class="alberto-page">
    <section id="alberto-showcase" class="relative overflow-hidden px-4 py-16 md:py-20 lg:px-8" data-reveal-group>
      <div class="alberto-gradient alberto-gradient-top"></div>
      <div class="alberto-gradient alberto-gradient-bottom"></div>

      <div class="hero min-h-[62vh] rounded-2xl border border-amber-800/60 bg-slate-900/45 shadow-xl backdrop-blur-sm">
        <div class="hero-content w-full max-w-7xl flex-col gap-10 px-4 py-8 md:px-8 md:py-10 lg:flex-row lg:items-center lg:justify-between">
          <div class="w-full max-w-2xl space-y-4" data-reveal-text>
            <span class="badge badge-warning badge-outline">Museum Operations Platform</span>
            <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100">Centralize reservations, events, and CMS workflows for Alberto Mansion Binan</h1>
            <p class="text-slate-300 md:text-lg">A unified platform for visitor reservations, museum events, and content management in Binan City.</p>
            <div class="divider divider-start my-1 text-slate-400">Heritage Management</div>
            <p class="text-sm md:text-base text-slate-400">
              This case study highlights an end-to-end museum system that supports staff operations while giving guests a polished public experience.
            </p>
            <div class="pt-2 flex flex-wrap gap-3">
              <a href="https://albertomansionbinan.com" target="_blank" rel="noopener noreferrer" class="btn btn-warning shadow-lg text-slate-900">
                Visit Alberto Mansion
              </a>
              <a href="#platform-features" class="btn btn-outline">View Features</a>
            </div>
          </div>

          <div class="mockup-window w-full max-w-3xl rounded-2xl border border-amber-800/60 bg-slate-900/65 shadow-xl" data-reveal-text>
            <div class="model-panel p-3 md:p-4">
              <img
                :src="landingPage"
                alt="Alberto Mansion landing page"
                class="alberto-hero-image"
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
        <p class="mt-2 text-slate-400">Reservation, event, and content modules designed for modern museum administration.</p>
      </div>
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <article
          v-for="feature in features"
          :key="feature.title"
          class="card alberto-card rounded-2xl overflow-hidden cursor-pointer"
          data-reveal-card
          data-hover-lift
          @click="openPreview(feature)"
        >
          <figure class="alberto-card-figure overflow-hidden">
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
              <span v-if="feature.badge" class="badge badge-warning badge-outline alberto-badge">{{ feature.badge }}</span>
            </div>
            <p class="text-slate-400 text-sm leading-relaxed">{{ feature.description }}</p>
            <div class="card-actions justify-end pt-1">
              <span class="btn btn-sm btn-outline alberto-preview-btn">Preview</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <dialog id="alberto_preview_modal" class="modal">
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
            <a href="https://albertomansionbinan.com" target="_blank" rel="noopener noreferrer" class="btn btn-warning btn-sm text-slate-900">Visit albertomansionbinan.com</a>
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
.alberto-page {
  background: radial-gradient(circle at top, #24170a 0%, #120b05 45%, #0a0603 100%);
  color: #e2e8f0;
  min-height: 100%;
}

[data-reveal-text],
[data-reveal-card] {
  opacity: 0;
  transform: translateY(24px) scale(0.98);
}

.alberto-card {
  position: relative;
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.84) 0%, rgba(15, 23, 42, 0.62) 100%),
    linear-gradient(120deg, rgba(245, 158, 11, 0.12) 0%, rgba(251, 191, 36, 0.05) 100%);
  border: 1px solid rgba(245, 158, 11, 0.3);
  box-shadow: 0 10px 26px rgba(2, 6, 23, 0.42);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  overflow: hidden;
}

.alberto-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, rgba(251, 191, 36, 0.8), rgba(245, 158, 11, 0.45));
  opacity: 0.65;
}

.alberto-card:hover {
  border-color: rgba(251, 191, 36, 0.55);
}

.alberto-card-figure {
  padding: 0.85rem 0.85rem 0;
}

.alberto-gradient {
  position: absolute;
  border-radius: 9999px;
  filter: blur(56px);
  pointer-events: none;
  z-index: 0;
}

.alberto-gradient-top {
  top: -120px;
  right: -80px;
  width: 280px;
  height: 280px;
  background: rgba(245, 158, 11, 0.2);
}

.alberto-gradient-bottom {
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

.alberto-hero-image {
  width: 100%;
  height: 360px;
  object-fit: cover;
  border-radius: 1rem;
  border: 1px solid rgba(251, 191, 36, 0.28);
}

@media (max-width: 767px) {
  .alberto-hero-image {
    height: 290px;
  }
}

.feature-image {
  border: 1px solid rgba(148, 163, 184, 0.2);
  transition: transform 0.35s ease, filter 0.35s ease;
}

.alberto-card:hover .feature-image {
  transform: scale(1.045);
  filter: brightness(1.05);
}

.alberto-badge {
  border-color: rgba(251, 191, 36, 0.45);
  color: #fcd34d;
  background: rgba(146, 64, 14, 0.2);
}

.alberto-preview-btn {
  border-color: rgba(251, 191, 36, 0.35);
  color: #fde68a;
}

.alberto-preview-btn:hover {
  border-color: rgba(251, 191, 36, 0.75);
  background: rgba(146, 64, 14, 0.28);
}
</style>

