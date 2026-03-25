<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { ref } from 'vue'
import arProductManagement from '@/assets/img/projects/saktospace/ar_product_management.jpg'
import categoryManagement from '@/assets/img/projects/saktospace/category_management.jpg'
import dashboard from '@/assets/img/projects/saktospace/dashboard.jpg'
import orderManagement from '@/assets/img/projects/saktospace/order_management.jpg'
import paymentHistory from '@/assets/img/projects/saktospace/payment_history.jpg'
import promotionManagement from '@/assets/img/projects/saktospace/promotion_management.jpg'
import { initSaktoSpaceAnimations } from '@/composables/useSaktoSpaceAnimations'

type Feature = {
  title: string
  description: string
  badge?: string
  image: string
}

const features: Feature[] = [
  {
    title: 'SaaS Analytics Dashboard',
    description: 'Monitor recent purchases, payments, and high-level performance metrics in one view.',
    badge: 'Dashboard',
    image: dashboard,
  },
  {
    title: 'AR Product Management',
    description: 'Manage product records and keep AR model mappings accurate for each item.',
    badge: 'Products',
    image: arProductManagement,
  },
  {
    title: 'Category Management',
    description: 'Organize furniture, appliances, and other catalog groups with a clear taxonomy.',
    badge: 'Catalog',
    image: categoryManagement,
  },
  {
    title: 'Order Management',
    description: 'Track deliveries, returns, and cancellations with actionable status controls.',
    badge: 'Orders',
    image: orderManagement,
  },
  {
    title: 'Payment History',
    description: 'Review refunded, successful, and canceled transactions with complete payment context.',
    badge: 'Payments',
    image: paymentHistory,
  },
  {
    title: 'Promotion Management',
    description: 'Upload and manage product promotions to boost campaign visibility and conversion.',
    badge: 'Promotions',
    image: promotionManagement,
  },
]

let cleanup: null | (() => void) = null
const selectedFeature = ref<Feature | null>(null)

const openPreview = (feature: Feature) => {
  selectedFeature.value = feature
  const modal = document.getElementById('sakto_preview_modal') as HTMLDialogElement | null
  modal?.showModal()
}

const closePreview = () => {
  const modal = document.getElementById('sakto_preview_modal') as HTMLDialogElement | null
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
  <div class="sakto-page">
    <section id="sakto-showcase" class="relative overflow-hidden px-4 py-16 md:py-20 lg:px-8" data-reveal-group>
      <div class="sakto-gradient sakto-gradient-top"></div>
      <div class="sakto-gradient sakto-gradient-bottom"></div>

      <div class="hero min-h-[62vh] rounded-2xl border border-amber-800/60 bg-slate-900/45 shadow-xl backdrop-blur-sm">
        <div class="hero-content w-full max-w-7xl flex-col gap-10 px-4 py-8 md:px-8 md:py-10 lg:flex-row lg:items-center lg:justify-between">
          <div class="w-full max-w-2xl space-y-4" data-reveal-text>
            <span class="badge badge-warning badge-outline">AR Commerce</span>
            <h1 class="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-100">Showcase products in 3D and manage operations in one platform</h1>
            <p class="text-slate-300 md:text-lg">Give teams a modern AR product management workflow with real-time dashboard visibility.</p>
            <div class="divider divider-start my-1 text-slate-400">Product Demo</div>
            <p class="text-sm md:text-base text-slate-400">
              This demo highlights how your team can present interactive 3D products while coordinating catalog, orders, payments, and promotions.
            </p>
            <div class="pt-2 flex flex-wrap gap-3">
              <a href="https://saktospace.com" target="_blank" rel="noopener noreferrer" class="btn btn-warning shadow-lg text-slate-900">
                Visit SaktoSpace
              </a>
              <a href="#platform-features" class="btn btn-outline">View Features</a>
            </div>
          </div>

          <div class="mockup-window w-full max-w-3xl rounded-2xl border border-amber-800/60 bg-slate-900/65 shadow-xl" data-reveal-text>
            <div class="model-panel p-3 md:p-4">
              <model-viewer
                src="https://modelviewer.dev/shared-assets/models/Astronaut.glb"
                alt="3D product preview"
                camera-controls
                auto-rotate
                rotation-per-second="12deg"
                exposure="1"
                shadow-intensity="0.85"
                environment-image="neutral"
                interaction-prompt="none"
                class="sakto-model-viewer"
              >

              </model-viewer>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="platform-features" class="px-4 pb-16 md:pb-20 lg:px-8" data-reveal-group>
      <div class="max-w-7xl mx-auto mb-7" data-reveal-text>
        <h2 class="text-2xl md:text-4xl font-bold text-slate-100">Platform Features</h2>
        <p class="mt-2 text-slate-400">Modern SaaS modules designed for scalable AR commerce workflows.</p>
      </div>
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <article
          v-for="feature in features"
          :key="feature.title"
          class="card sakto-card rounded-2xl overflow-hidden cursor-pointer"
          data-reveal-card
          data-hover-lift
          @click="openPreview(feature)"
        >
          <figure class="sakto-card-figure overflow-hidden">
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
              <span v-if="feature.badge" class="badge badge-warning badge-outline sakto-badge">{{ feature.badge }}</span>
            </div>
            <p class="text-slate-400 text-sm leading-relaxed">{{ feature.description }}</p>
            <div class="card-actions justify-end pt-1">
              <span class="btn btn-sm btn-outline sakto-preview-btn">Preview</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <dialog id="sakto_preview_modal" class="modal">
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
            <a href="https://saktospace.com" target="_blank" rel="noopener noreferrer" class="btn btn-warning btn-sm text-slate-900">Visit saktospace.com</a>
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
.sakto-page {
  background: radial-gradient(circle at top, #24170a 0%, #120b05 45%, #0a0603 100%);
  color: #e2e8f0;
  min-height: 100%;
}

[data-reveal-text],
[data-reveal-card] {
  opacity: 0;
  transform: translateY(24px) scale(0.98);
}

.sakto-card {
  position: relative;
  background:
    linear-gradient(180deg, rgba(15, 23, 42, 0.84) 0%, rgba(15, 23, 42, 0.62) 100%),
    linear-gradient(120deg, rgba(245, 158, 11, 0.12) 0%, rgba(251, 191, 36, 0.05) 100%);
  border: 1px solid rgba(245, 158, 11, 0.3);
  box-shadow: 0 10px 26px rgba(2, 6, 23, 0.42);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  overflow: hidden;
}

.sakto-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, rgba(251, 191, 36, 0.8), rgba(245, 158, 11, 0.45));
  opacity: 0.65;
}

.sakto-card:hover {
  border-color: rgba(251, 191, 36, 0.55);
}

.sakto-card-figure {
  padding: 0.85rem 0.85rem 0;
}

.sakto-gradient {
  position: absolute;
  border-radius: 9999px;
  filter: blur(56px);
  pointer-events: none;
  z-index: 0;
}

.sakto-gradient-top {
  top: -120px;
  right: -80px;
  width: 280px;
  height: 280px;
  background: rgba(245, 158, 11, 0.2);
}

.sakto-gradient-bottom {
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

.sakto-model-viewer {
  width: 100%;
  height: 360px;
  border-radius: 1rem;
  background: radial-gradient(circle at 50% 30%, rgba(245, 158, 11, 0.2), rgba(15, 23, 42, 0.95) 68%);
}

@media (max-width: 767px) {
  .sakto-model-viewer {
    height: 290px;
  }
}

.feature-image {
  border: 1px solid rgba(148, 163, 184, 0.2);
  transition: transform 0.35s ease, filter 0.35s ease;
}

.sakto-card:hover .feature-image {
  transform: scale(1.045);
  filter: brightness(1.05);
}

.sakto-badge {
  border-color: rgba(251, 191, 36, 0.45);
  color: #fcd34d;
  background: rgba(146, 64, 14, 0.2);
}

.sakto-preview-btn {
  border-color: rgba(251, 191, 36, 0.35);
  color: #fde68a;
}

.sakto-preview-btn:hover {
  border-color: rgba(251, 191, 36, 0.75);
  background: rgba(146, 64, 14, 0.28);
}
</style>

