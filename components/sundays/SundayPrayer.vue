<script setup lang="ts">
withDefaults(defineProps<{ level?: 1 | 2 }>(), { level: 1 });
</script>

<template>
  <section id="prayer" class="service">
    <component :is="`h${level}`" class="service-title">Sunday Prayer Meeting</component>
    <p class="service-time">6:00pm</p>
    <p>When it isn’t a communion service, we have a Sunday prayer service at 6pm.</p>
    <p>There will be a brief thought on the scriptures and then a short time of prayer together, before the evening service.</p>
    <p v-if="level === 2">
      <NuxtLink to="/whats-on/sunday-prayer" class="more">More about the prayer meeting</NuxtLink>
    </p>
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
.more {
  color: var(--nav-bar-bg-color);
  font-weight: 600;
}
</style>