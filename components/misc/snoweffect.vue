<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  enabled: { type: Boolean, default: true },
  count: { type: Number, default: 120 },
  contained: { type: Boolean, default: false }, // size to parent instead of window
  limit: { type: Number, default: 1 },          // fall distance as a multiple of the height
  speedScale: { type: Number, default: 1 },     // multiplier for traverse-time matching
})

const canvas = ref(null)
let ctx, flakes = [], raf = null, ro = null
let w = 0, h = 0
let last = 0 // timestamp of the previous frame

function resize() {
  const c = canvas.value
  if (!c) return
  if (props.contained) {
    const r = c.parentElement.getBoundingClientRect()
    w = r.width; h = r.height
  } else {
    w = window.innerWidth; h = window.innerHeight
  }
  c.width = w
  c.height = h
}

function createFlake() {
  return {
    x: Math.random() * w,
    y: Math.random() * h * props.limit,
    r: Math.random() * 2.5 + 0.8,
    speed: Math.random() * 0.8 + 0.4,
    drift: Math.random() * 0.6 - 0.3,
    phase: Math.random() * Math.PI * 2,
  }
}

function syncFlakeCount() {
  const target = Math.max(0, props.count)
  if (flakes.length < target) {
    flakes.push(...Array.from({ length: target - flakes.length }, createFlake))
  } else if (flakes.length > target) {
    flakes.length = target
  }
}

function tick(now = performance.now()) {
  // 1 = one frame at 60fps; capped so flakes don't jump after a stall
  const dt = last ? Math.min((now - last) / (1000 / 60), 3) : 1
  last = now

  if (!w || !h) {
    raf = requestAnimationFrame(tick)
    return
  }
  ctx.clearRect(0, 0, w, h)
  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  const floor = h * props.limit
  const scale = props.speedScale * dt
  for (const f of flakes) {
    f.y += f.speed * scale
    f.phase += 0.01 * Math.max(0.5, props.speedScale) * dt
    f.x += (f.drift + Math.sin(f.phase) * 0.3) * scale
    if (f.y > floor) { f.y = -5; f.x = Math.random() * w }
    if (f.x > w) f.x = 0
    if (f.x < 0) f.x = w
    ctx.beginPath()
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
    ctx.fill()
  }
  raf = requestAnimationFrame(tick)
}

function start() {
  if (raf) return
  resize(); syncFlakeCount(); tick()
}
function stop() {
  cancelAnimationFrame(raf); raf = null
  last = 0
  ctx?.clearRect(0, 0, w, h)
}

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  if (props.contained) {
    ro = new ResizeObserver(resize)
    ro.observe(canvas.value.parentElement)
  } else {
    window.addEventListener('resize', resize)
  }
  if (props.enabled) start()
})
onBeforeUnmount(() => {
  stop()
  ro?.disconnect()
  window.removeEventListener('resize', resize)
})

watch(() => props.enabled, (on) => (on ? start() : stop()))
watch(() => props.count, () => { if (raf) syncFlakeCount() })
</script>

<template>
  <canvas
    ref="canvas"
    class="snow"
    :class="{ 'snow--contained': contained }"
    aria-hidden="true"
  />
</template>

<style scoped>
.snow {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 50;
}

/* Sits inside the parent, under the title, and fades out towards the bottom */
.snow--contained {
  position: absolute;
  width: 100%;
  height: 100%;
  z-index: 0;
  -webkit-mask-image: linear-gradient(to bottom, #000 55%, transparent 90%);
  mask-image: linear-gradient(to bottom, #000 55%, transparent 90%);
}
</style>