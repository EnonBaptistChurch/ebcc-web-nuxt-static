<script setup lang="ts">
import SundayMorning from '../../components/sundays/SundayMorning.vue';
import SundayPrayer from '../../components/sundays/SundayPrayer.vue';
import SundayEvening from '../../components/sundays/SundayEvening.vue';
import { useHead } from 'nuxt/app';

// Drop your photo here (congregation from behind during a hymn). Remove the <img> if you don't have it yet.
const heroImage = '/images/building/new-enon-1920.webp';

useHead({
  title: 'Sunday Services - Enon Baptist Church',
  meta: [
    {
      name: 'description',
      content:
        'Sunday services at Enon Baptist Church, Chatham: morning worship at 11:15am and evening worship at 6:30pm (also on Zoom). Bible preaching, traditional hymns and a warm welcome.'
    }
  ]
});
</script>

<template>
  <div>
    <img
      :src="heroImage"
      alt="Our congregation singing a hymn at Enon Baptist Church"
      class="hero"
      width="1920"
      height="640"
      fetchpriority="high"
    />

    <div class="page">
      <div class="intro">
        <h1>Sunday Services</h1>
        <p>Everyone is given a warm welcome at Enon. Our worship is God-focused and traditional in style. We sing hymns, read the Bible, pray and listen to God speak through the preaching of His Word.</p>
        <p>Questions are very welcome after each service and light refreshments are available. If you are new, we generally recommend you come to the morning service.</p>
      </div>

      <div class="services">
        <SundayMorning :level="2" />
        <SundayPrayer :level="2" />
        <SundayEvening :level="2" />
      </div>

      <div class="find">
        <p>Enon Baptist Church, Skinner Street, Chatham, ME4 5RF</p>
        <NuxtLink to="/find-us" class="button">Get directions</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Full-width photo, same technique as the What We Believe hero */
.hero {
  display: block;
  width: 100vw;
  margin-left: calc(50% - 50vw);
  height: clamp(13rem, 32vw, 24rem);
  object-fit: cover;
}

.page {
  max-width: 70rem;
  margin: 0 auto;
  padding: 2rem 1.25rem 3rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.intro {
  max-width: 45rem;
}
.intro h1 {
  margin: 0 0 1rem;
  color: var(--nav-bar-bg-color);
}
.intro p {
  margin: 0 0 0.75rem;
  font-size: 1.1rem;
  line-height: 1.6;
}

.services {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1.75rem;
}

.find {
  border-top: 1px solid #d9ccb5;
  padding-top: 1rem;
}

.button {
  display: inline-block;
  background: var(--button-bg-color);
  color: var(--button-text-color);
  font-weight: 600;
  padding: 0.75rem 1.4rem;
  border-radius: 6px;
  text-decoration: none;
}
.button:hover {
  filter: brightness(1.15);
}

@media (min-width: 48rem) {
  .page {
    padding: 3rem 1.5rem 3.5rem;
  }
}

/* Morning, prayer, evening: left to right, in the order they happen */
@media (min-width: 64rem) {
  .services {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.5rem;
  }
}
</style>