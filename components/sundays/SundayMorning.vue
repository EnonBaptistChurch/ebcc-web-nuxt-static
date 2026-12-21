<script setup lang="ts">
// level 1 on the stand-alone /whats-on/sunday-morning page, 2 when used inside /whats-on/sunday-services
withDefaults(defineProps<{ level?: 1 | 2 }>(), { level: 1 });
</script>

<template>
  <section id="morning" class="service">
    <component :is="`h${level}`" class="service-title">Sunday Morning Service</component>
    <p class="service-time">11:15am</p>
    <p>Join us for our Sunday morning service, where we gather to worship, pray, and hear from God’s Word.</p>
    <p>Parents with little ones are welcome too! There’s a crèche available in the room just behind the pastor, where you can take your children if needed.</p>
    <p>For older children, we provide sermon worksheets partway through the service to help them engage with what’s being taught.</p>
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
</style>