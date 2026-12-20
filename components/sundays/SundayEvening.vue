<script setup lang="ts">
withDefaults(defineProps<{ level?: 1 | 2 }>(), { level: 1 });

function openZoom() {
  // Build the link in pieces so bots can't just read it from source
  const base = 'https://us02web.zoom.us/j/';
  const id = '468947237';
  const query = '?pwd=OGJaRDdqaFdabzZ2VEdacFdIS3ZMQT09';
  window.open(base + id + query, '_blank', 'noopener,noreferrer');
}
</script>

<template>
  <section id="evening" class="service">
    <component :is="`h${level}`" class="service-title">Sunday Evening Service</component>
    <p class="service-time">6:30pm</p>
    <p>Join us for our Sunday evening service, where we gather to worship, pray, and hear from God’s Word. We encourage all who are able to attend to join us.</p>
    <p>For those unable to join us in person, the evening service is also accessible via Zoom.</p>
    <button type="button" class="zoom-btn" @click="openZoom">Join Zoom</button>

  </section>
</template>

<style scoped>
.service {
  border-top: 1px solid #d9ccb5;
  padding-top: 1rem;
}
.service-title {
  margin: 0 0 0.15rem;
  font-size: 1.5rem;
  color: var(--nav-bar-bg-color);
}
.service-time {
  margin: 0 0 0.9rem;
  font-size: 1.25rem;
  font-weight: 600;
}
.service p {
  margin: 0 0 0.75rem;
  line-height: 1.6;
}

/* Matches the site's navy/cream buttons */
.zoom-btn {
  background-color: var(--button-bg-color);
  color: var(--button-text-color);
  font: inherit;
  font-weight: 600;
  padding: 0.75rem 1.4rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  transition: filter 0.2s, transform 0.1s;
}
.zoom-btn:hover {
  filter: brightness(1.15);
}
.zoom-btn:active {
  transform: scale(0.97);
}
.zoom-btn:focus-visible {
  outline: 2px solid var(--button-bg-color);
  outline-offset: 3px;
}
</style>