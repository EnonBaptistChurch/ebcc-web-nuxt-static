<script setup lang="ts">
import { useHead } from 'nuxt/app';

useHead({
  title: 'Quarterly Online Prayer Meeting - Enon Baptist Church',
  meta: [
    {
      name: 'description',
      content:
        'An online prayer meeting, usually once a quarter, for those at Enon Baptist Church, Chatham who can’t normally get to the weekly prayer meeting.'
    }
  ]
});

const zoomUrl = 'https://us02web.zoom.us/j/84104984721?pwd=UG5wNGp2eXpDUWtUVmZoRFBPcjVvUT09';
</script>

<template>
  <div class="text-content">
    <h1>Quarterly Online Prayer Meeting</h1>
    <p>
      For those who cannot normally get to the weekly prayer meeting, we have an online prayer meeting, usually around
      once a quarter.
    </p>
    <p>
      <a :href="zoomUrl" class="zoom-btn" target="_blank" rel="noopener noreferrer">
        Join the prayer meeting on Zoom
        <span class="visually-hidden">(opens in a new tab)</span>
      </a>
    </p>
    <p>
      Prefer to come in person? See our
      <NuxtLink to="/whats-on/sunday-prayer/">Sunday prayer meeting</NuxtLink>.
    </p>
  </div>
</template>

<style scoped>
/* Matches the site's navy and cream buttons */
.zoom-btn {
  display: inline-block;
  background-color: var(--button-bg-color);
  color: var(--button-text-color);
  font-weight: 600;
  padding: 0.75rem 1.4rem;
  border-radius: 6px;
  text-decoration: none;
}
.zoom-btn:hover {
  filter: brightness(1.15);
}
.zoom-btn:focus-visible {
  outline: 2px solid var(--button-bg-color);
  outline-offset: 3px;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>