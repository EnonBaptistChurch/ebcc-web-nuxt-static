<template>
  <article class="whats-on-container">
    <h1>What's On</h1>

    <div class="whats-on-layout">
      <div class="meetings-column">
        <h2 class="meetings-heading">
          <button
            type="button"
            class="toggle-btn"
            :aria-expanded="meetingsOpen"
            aria-controls="weekly-meetings"
            @click="meetingsOpen = !meetingsOpen"
          >
            <span>Weekly Meetings</span>
            <svg
              class="chevron"
              :class="{ open: meetingsOpen }"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 8l5 5 5-5" />
            </svg>
          </button>
        </h2>

        <div id="weekly-meetings" v-show="meetingsOpen" class="meetings-panel">
          <section v-for="group in eventsByDay" :key="group.day" class="day-section">
            <h3 class="day-title">{{ group.day }}</h3>

            <div class="cards-grid">
              <div v-for="event in group.events" :key="event.id" class="event-card">
                <div v-if="event.image" class="event-image">
                  <img :src="event.image" :alt="event.imageAlt ?? ''" loading="lazy" />
                </div>

                <div class="event-content">
                  <div class="card-header">
                    <div class="card-header-row">
                      <NuxtLink :to="event.url" class="event-title">{{ event.title }}</NuxtLink>
                      <span class="event-time">{{ event.time }}</span>
                    </div>
                  </div>

                  <div class="card-body">
                    <span v-if="event.note" class="event-note">{{ event.note }}</span>

                    <p v-if="event.description" class="event-description">
                      {{ event.description }}
                    </p>
                  </div>

                  <div v-if="event.additionalLinks?.length" class="card-footer">
                    <NuxtLink
                      v-for="(link, idx) in event.additionalLinks"
                      :key="idx"
                      :to="link.url"
                      class="card-link"
                    >
                      {{ link.text }}
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <aside class="table-column">
        <whatsOnTable />
      </aside>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useHead } from 'nuxt/app';
import { eventCardsData } from '../../data/whats-on';
import whatsOnTable from '../../components/whatsOnTable.vue';

useHead({
  title: "What's On - Enon Baptist Church",
  meta: [
    {
      name: 'description',
      content: "Discover regular meetings at Enon Baptist Church, Chatham. Join us for worship, Bible study and children's activities."
    }
  ]
});

// Set to false if you want it collapsed by default
const meetingsOpen = ref(true);

const eventsByDay = computed(() => {
  const groups = new Map<string, typeof eventCardsData>();

  for (const event of eventCardsData) {
    if (!groups.has(event.day)) {
      groups.set(event.day, []);
    }
    groups.get(event.day)!.push(event);
  }

  return Array.from(groups.entries()).map(([day, events]) => ({ day, events }));
});
</script>

<style scoped>
.whats-on-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 1.5rem;
}

/* Single column at every width: meetings first, calendar table underneath */
.whats-on-layout {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.meetings-heading {
  margin: 0 0 1rem;
}

.toggle-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  max-width: 85ch;
  padding: 0.6rem 1rem;
  font: inherit;
  color: inherit;
  text-align: left;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.toggle-btn:hover {
  background-color: #f1f5f9;
  color: #0284c7;
}

.toggle-btn:focus-visible {
  outline: 2px solid #0284c7;
  outline-offset: 2px;
}

.chevron {
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.chevron.open {
  transform: rotate(180deg);
}

.day-section {
  max-width: 85ch;
}

.day-title {
  font-size: 1.35rem;
  color: #0369a1;
  border-bottom: 2px solid #e0f2fe;
  padding-bottom: 0.35rem;
  margin-bottom: 1rem;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
  gap: 1.25rem;
}

.event-card {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.event-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

/* Stacked on very narrow screens */
.event-image {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

/* Absolute so the photo's own size never stretches the card */
.event-image img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.event-card:hover .event-image img {
  transform: scale(1.05);
}

.event-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.card-header {
  padding: 0.75rem 1rem;
  background-color: #f8fafc;
  border-bottom: 1px solid #f1f5f9;
}

.card-header-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.75rem;
}

.event-title {
  font-size: 1.05rem;
  text-decoration: none;
  color: #0f172a;
}

.event-title:hover {
  color: #0284c7;
  text-decoration: underline;
}

.event-time {
  font-size: 0.875rem;
  font-weight: 600;
  color: #0369a1;
  white-space: nowrap;
}

.card-body {
  padding: 0.5rem 1rem;
  flex-grow: 1;
}

.event-note {
  display: inline-block;
  font-size: 0.8rem;
  background-color: #104268;
  color: #fafafa;
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
}

.event-description {
  margin: 0.5rem 0 0;
  font-size: 0.875rem;
  color: #475569;
  line-height: 1.4;
}

.card-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-top: 1px solid #f1f5f9;
  background-color: #fafafa;
  font-size: 0.85rem;
}

.card-link {
  color: #0284c7;
  text-decoration: none;
  font-weight: 500;
}

.card-link:hover {
  text-decoration: underline;
}

/* Image on the left */
@media (min-width: 360px) {
  .event-card {
    flex-direction: row;
  }

  .event-image {
    flex: 0 0 35%;
    max-width: 150px;
    min-height: 20px;
    aspect-ratio: auto;
  }
}
</style>