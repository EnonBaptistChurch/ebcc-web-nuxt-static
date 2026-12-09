<script setup lang="ts">
const { public: config } = useRuntimeConfig()

const date = new Date(config.lastUpdated as string)
const isValid = !Number.isNaN(date.getTime())

// Fixed locale + time zone so server and browser render the same text (no hydration mismatch)
const label = isValid
  ? new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Europe/London',
    }).format(date)
  : ''
</script>

<template>
  <span v-if="isValid">
    Last updated <time :datetime="date.toISOString()">{{ label }}</time>
  </span>
</template>