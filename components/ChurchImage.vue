<template>
  <section ref="heroRef" class="church-hero">
    <img
      src="/images/building/enonOutside-1920.webp"
      srcset="
        /images/building/enonOutside-320.webp 320w,
        /images/building/enonOutside-480.webp 480w,
        /images/building/enonOutside-640.webp 640w,
        /images/building/enonOutside-768.webp 768w,
        /images/building/enonOutside-1024.webp 1024w,
        /images/building/enonOutside-1280.webp 1280w,
        /images/building/enonOutside-1440.webp 1440w,
        /images/building/enonOutside-1920.webp 1920w
      "
      sizes="100vw"
      alt="Enon Baptist Church"
      class="church-hero__image"
      width="1920"
      height="1080"
      fetchpriority="high"
    />
    <div class="church-hero__shade" aria-hidden="true" />
    <SnowEffect v-if="snow" class="church-hero__snow"
      contained
      :enabled="snow"
      :count="snowAmount"
      :limit="3"
      :speed-scale="snowSpeedScale"
    />
    <div v-if="$slots.default" class="church-hero__content">
      <slot />
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import SnowEffect from '../components/misc/snoweffect.vue'

const heroRef = ref(null)
const snowAmount = ref(600)    // small start; recalculated once the hero is measured
const snowSpeedScale = ref(5)

const now = new Date()
const snow = computed(() => now.getMonth() === 11 && now.getDate() === 25)

let observer
let debounceTimer

function updateSnowMetrics(width, height) {
  const area = width * height
  const density = 1400 // square pixels per flake
  const minFlakes = 600
  const maxFlakes = 1200
  snowAmount.value = Math.min(maxFlakes, Math.max(minFlakes, Math.round(area / density)))

  // Match fall duration across 300px mobile vs 595px desktop
  const baselineHeight = 595
  snowSpeedScale.value = Math.min(2.25, Math.max(1.45, height / baselineHeight))
}

onMounted(() => {
  if (!heroRef.value || typeof ResizeObserver === 'undefined') return

  observer = new ResizeObserver((entries) => {
    const entry = entries[0]
    if (!entry) return

    const { width, height } = entry.contentRect
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      updateSnowMetrics(width, height)
    }, 150)
  })

  observer.observe(heroRef.value)
})

onBeforeUnmount(() => {
  clearTimeout(debounceTimer)
  observer?.disconnect()
})
</script>

<style scoped>
.church-hero {
  position: relative;
  overflow: hidden;
  width: 100%;
  /* Taller than before so the roof peak isn't clipped on wide screens */
  height: clamp(280px, 42vw, 595px);
  background-color: #1f2937; /* shown while the image loads */
}

.church-hero__image {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* 0% = top of photo, 100% = bottom. Lower = shows more roof/sky */
  object-position: center 55%;
}

/* Strong fade at the bottom so the title is readable over the doors/fence */
.church-hero__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0) 40%,
    rgba(0, 0, 0, 0.55) 75%,
    rgba(0, 0, 0, 0.8) 100%
  );
}

.church-hero__content {
  position: absolute;
  inset: auto auto 0 0;
  box-sizing: border-box;
  padding: clamp(1rem, 3vw, 1.5rem) 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: #fff;
}

@media (max-width: 600px) {
  .church-hero {
    height: 300px;
  }
  .church-hero__image {
    object-position: center 20%;
  }
}
</style>