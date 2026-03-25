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
  subtitle: string
  image: string
}

const features: Feature[] = [
  {
    title: 'AR Product Management',
    subtitle: 'Products + AR model mapping',
    image: arProductManagement,
  },
  {
    title: 'Category Management',
    subtitle: 'Furniture / appliances structure',
    image: categoryManagement,
  },
  {
    title: 'Analytics Dashboard',
    subtitle: 'Purchases, payments, and key metrics',
    image: dashboard,
  },
  {
    title: 'Order Management',
    subtitle: 'Success, return, and cancel states',
    image: orderManagement,
  },
  {
    title: 'Payment History',
    subtitle: 'Refunded, successful, canceled',
    image: paymentHistory,
  },
  {
    title: 'Promotion Management',
    subtitle: 'Promo uploads and campaign boosts',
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
    <section class="hero sakto-hero min-h-[86vh] px-4 lg:px-8 relative overflow-hidden">
      <div class="sakto-orb sakto-orb-a" data-float="left"></div>
      <div class="sakto-orb sakto-orb-b" data-float="right"></div>
      <div class="sakto-grid-overlay" data-hero-layer="bg" data-animated></div>
      <div class="hero-content max-w-7xl w-full grid lg:grid-cols-2 gap-8 items-center">
        <div class="space-y-6" data-hero-layer="text" data-animated>
          <div class="badge badge-info badge-outline" data-hero-layer="accent" data-animated>FC Home Center</div>
          <h1 class="text-4xl md:text-6xl font-extrabold leading-tight">SaktoSpace AR Commerce</h1>
          <p class="text-slate-400 max-w-xl">Image-first showcase of the admin system powering AR shopping workflows.</p>
          <div class="flex flex-wrap gap-2">
            <span class="badge badge-primary badge-outline" data-hero-layer="accent" data-animated>Flutter</span>
            <span class="badge badge-primary badge-outline" data-hero-layer="accent" data-animated>Laravel</span>
            <span class="badge badge-primary badge-outline" data-hero-layer="accent" data-animated>ARKit / ARCore</span>
            <span class="badge badge-primary badge-outline" data-hero-layer="accent" data-animated>DaisyUI + Anime.js</span>
          </div>
          <div class="flex flex-wrap gap-3" data-hero-layer="accent" data-animated>
            <a href="https://saktospace.com" target="_blank" rel="noreferrer" class="btn btn-primary">Visit saktospace.com</a>
            <a href="#sakto-features" class="btn btn-ghost">Explore Visuals</a>
          </div>
        </div>

        <div class="mockup-window border border-slate-700/80 bg-slate-900/60 shadow-2xl" data-hero-layer="frame" data-animated>
          <div class="p-2 md:p-3" data-hero-layer="image" data-animated>
            <img :src="dashboard" alt="SaktoSpace Dashboard" class="w-full h-[300px] md:h-[420px] object-cover rounded-lg" data-wipe data-animated />
          </div>
        </div>
      </div>
    </section>

    <section id="sakto-features" class="px-4 lg:px-8 py-14" data-reveal data-animated>
      <div class="max-w-7xl mx-auto mb-8">
        <h2 class="text-3xl md:text-5xl font-bold">Cinematic Feature Frames</h2>
      </div>
      <div class="max-w-7xl mx-auto grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
        <article
          v-for="feature in features"
          :key="feature.title"
          class="card glass bg-slate-900/60 border border-slate-700/70 overflow-hidden cursor-pointer"
          data-layered
          data-tilt
          data-animated
          @click="openPreview(feature)"
        >
          <figure class="overflow-hidden">
            <img :src="feature.image" :alt="feature.title" loading="lazy" class="h-64 w-full object-cover transition-transform duration-500" data-wipe data-parallax data-speed="20" data-animated />
          </figure>
          <div class="card-body p-4">
            <h3 class="card-title text-lg">{{ feature.title }}</h3>
            <p class="text-slate-400 text-sm">{{ feature.subtitle }}</p>
            <div class="card-actions justify-end">
              <span class="btn btn-sm btn-outline">Preview</span>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="px-4 lg:px-8 py-10" data-reveal data-animated>
      <div class="max-w-7xl mx-auto">
        <div class="carousel rounded-box w-full gap-4">
          <div v-for="feature in features" :key="`carousel-${feature.title}`" class="carousel-item w-[88%] md:w-[62%] lg:w-[42%]">
            <div class="relative w-full overflow-hidden rounded-2xl border border-slate-700/80" data-layered>
              <img :src="feature.image" :alt="feature.title" class="w-full h-[300px] md:h-[360px] object-cover" data-carousel-image data-parallax data-speed="10" data-animated />
              <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <p class="font-semibold">{{ feature.title }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="px-4 lg:px-8 py-16" data-reveal data-animated>
      <div class="max-w-7xl mx-auto card glass border border-slate-700/70 bg-slate-900/55">
        <div class="card-body">
          <h2 class="text-2xl md:text-4xl font-bold" data-layered>Live AR shopping flow for FC Home Center</h2>
          <p class="text-slate-400 max-w-2xl" data-layered>Visual-first experience with smooth transitions, layered reveals, and responsive motion.</p>
          <div class="card-actions" data-layered>
            <a href="https://saktospace.com" target="_blank" rel="noreferrer" class="btn btn-primary">Open saktospace.com</a>
          </div>
        </div>
      </div>
    </section>

    <dialog id="sakto_preview_modal" class="modal">
      <div class="modal-box max-w-5xl p-0 bg-slate-900 border border-slate-700">
        <figure class="max-h-[70vh] overflow-hidden">
          <img v-if="selectedFeature" :src="selectedFeature.image" :alt="selectedFeature.title" class="w-full object-cover" />
        </figure>
        <div class="p-5">
          <h3 class="font-bold text-xl">{{ selectedFeature?.title }}</h3>
          <p class="text-slate-400 mt-2">{{ selectedFeature?.subtitle }}</p>
          <div class="mt-4">
            <a href="https://saktospace.com" target="_blank" rel="noreferrer" class="btn btn-primary btn-sm">Visit saktospace.com</a>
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
  background: radial-gradient(circle at top, #0e1628 0%, #080c14 45%, #060912 100%);
  color: #e2e8f0;
  min-height: 100%;
  overflow: hidden;
}

.sakto-hero {
  position: relative;
  padding: 5.5rem 1.5rem 4rem;
  overflow: hidden;
}

.sakto-grid-overlay {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(56, 189, 248, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(56, 189, 248, 0.08) 1px, transparent 1px);
  background-size: 54px 54px;
  mask-image: radial-gradient(circle at 30% 20%, #000 0%, transparent 74%);
  pointer-events: none;
}

.sakto-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(80px);
  pointer-events: none;
}

.sakto-orb-a {
  width: 360px;
  height: 360px;
  background: rgba(59, 130, 246, 0.22);
  top: -80px;
  right: -100px;
}

.sakto-orb-b {
  width: 300px;
  height: 300px;
  background: rgba(6, 182, 212, 0.18);
  bottom: -100px;
  left: -80px;
}

[data-animated] {
  opacity: 0;
}

[data-tilt] {
  transform-style: preserve-3d;
  will-change: transform;
}

[data-wipe] {
  clip-path: inset(0% 0% 100% 0%);
}

.carousel-item img {
  transition: transform 0.3s ease;
}
</style>

