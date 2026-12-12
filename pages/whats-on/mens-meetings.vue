<template>
  <div class="text-content">
    <div class="overall-content">
    <div class="content-textual">
      
      <h1>Men's Meetings</h1>
      
      <p>
  On select Sunday afternoons around 2:00 PM—following the morning service and a shared lunch in the church building for the men and their families—we hold our Men's Meeting. Upcoming dates are announced during the morning service and listed on the church notice sheet a week or two in advance.
</p>

<p>
  In these sessions, we either work through a book together or explore standalone topics relevant to men in their Christian lives, such as Biblical manhood, Biblical recreation, and money.
</p>

<p>
  Each meeting centres on opening and discussing the Bible together, before closing in prayer.
</p>

      <p>In the past, we have studied books, such as:</p>
      
    </div>
    <FormerBooksCarousel :books="mensMeetingBooks" style="margin-bottom:1.5rem;" />
  </div>
  </div>
</template>

<script setup lang="ts">
import { useHead } from 'nuxt/app';
import { mensMeetingBooks } from '../../data/mensMeetingBooks'; // Adjust import path as needed
import FormerBooksCarousel from '../../components/widgets/FormerBooksCarousel.vue';

useHead({
  title: "Men's Meetings - Enon Baptist Church",
  meta: [
    {
      name: 'description',
      content: "Men's meetings happen after the morning service at Enon Baptist Church, Chatham. A time for fellowship, discussion, and growth among men."
    }
  ]
});
</script>

<style scoped>
.overall-content {
  max-width: 100ch;
  margin:0 auto;
}
.content-textual {
  max-width: 88ch;
  margin:0 auto;
}
</style>