<script setup lang="ts">
import SundayPrayer from '../../components/sundays/SundayPrayer.vue';
import { useHead } from 'nuxt/app';

useHead({
  title: 'Sunday Prayer Meeting - Enon Baptist Church',
  meta: [
    {
      name: 'description',
      content: 'A Believer coming to the evening service? Why not join us for a time to come together in prayer before the evening service.'
    }
  ]
});
</script>

<template>
  <div class="text-content">
    <SundayPrayer />
    <p>
      This takes place before the
      <NuxtLink to="/whats-on/sunday-services/#evening">Sunday Evening Service</NuxtLink> at 6:30pm.
    </p>
  </div>
</template>