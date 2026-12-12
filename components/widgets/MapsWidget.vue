<template>
  <div class="map-wrapper" :class="{ 'map-wrapper--loaded': mapLoaded }">
    <iframe
      v-if="mapLoaded"
      :src="mapUrl"
      title="Map showing the location of Enon Baptist Church"
      allowfullscreen
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      class="mapcontainer"
    />

    <div v-else class="map-placeholder">
      <p>
        To show an interactive map we load Google Maps. Google may set cookies and will
        receive your IP address. Nothing is loaded unless you choose to show the map.
        See our <NuxtLink to="/cookies">Cookie Notice</NuxtLink>.
      </p>

      <div class="map-actions">
        <button type="button" class="map-button" @click="mapLoaded = true">
          Show map
        </button>
        <a :href="directionsUrl" target="_blank" rel="noopener noreferrer">
          Get directions (opens Google Maps)
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const mapUrl =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2490.338154880195!2d0.5245410153408684!3d51.378462827943984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8cd053f801537%3A0x39e4cda4ed625544!2sEnon+Baptist+Church!5e0!3m2!1sen!2suk!4v1485452280704';

const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=Enon+Baptist+Church%2C+Skinner+Street%2C+Chatham%2C+ME4+5RF';

// The iframe is not rendered, so nothing is requested from Google, until this is true
const mapLoaded = ref(false);
</script>

<style scoped>
.map-wrapper {
  display: flex;
  width: 100%;
  height: 100%;
}

/* Only reserve map height once the map is actually loaded */
.map-wrapper--loaded {
  min-height: 300px; /* Adjust as needed */
}

.mapcontainer {
  width: 100%;
  height: 100%;
  border: none;
  flex: 1;
}

.map-placeholder {
  flex: 1;
  display: grid;
  gap: 0.75rem;
  align-content: start;
  margin-top: 0.75rem;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.04); /* soft panel instead of a second border */
  border-radius: 0.5rem;
  font-size: 0.95rem;
}

.map-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1rem;
  align-items: center;
}

.map-button {
  padding: 0.6rem 1.2rem;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}
</style>