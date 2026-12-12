<template>
<div class="text-content">
    <h1>Sunday Prayer Meeting</h1>
        <div>
            <p>When it isn't a communion service, we have a Sunday prayer service at 6pm.</p>
            <P>There will be a brief thought on the scriptures and then a short time of prayer together.</P>
            <P>This occurs before the <NuxtLink href="/whats-on/sunday-evening/">Sunday Evening Meeting</NuxtLink> at 6:30pm</P>
        </div>
</div>
</template>
<script setup lang="ts">
import { useHead } from 'nuxt/app';
useHead({
  title: 'Sunday Prayer Meeting - Enon Baptist Church',
  meta: [
    {
      name: 'description',
      content: 'A Believer coming to the evening service? Why not join us for a time to come together in prayer before the evening service.'
    }
  ]
})
</script>