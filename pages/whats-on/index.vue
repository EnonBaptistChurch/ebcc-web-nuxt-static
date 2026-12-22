<template>
  <article class="whats-on-container">
    <h1>What's On</h1>

    <!-- Tabs: only shown below 1100px; on wide screens both columns show side by side -->
    <div class="tabs" role="tablist" aria-label="What's On sections">
      <button
        v-for="tab in tabs"
        :id="`tab-${tab.id}`"
        :key="tab.id"
        ref="tabButtons"
        type="button"
        role="tab"
        class="tab-btn"
        :class="{ active: activeTab === tab.id }"
        :aria-selected="activeTab === tab.id"
        :aria-controls="`panel-${tab.id}`"
        :tabindex="activeTab === tab.id ? 0 : -1"
        @click="activeTab = tab.id"
        @keydown="onTabKeydown($event, tab.id)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="whats-on-layout">
      <section
        id="panel-weekly"
        role="tabpanel"
        aria-labelledby="tab-weekly"
        class="weekly-column"
        :class="{ 'is-inactive': activeTab !== 'weekly' }"
      >
        <h2 class="column-heading">Weekly Meetings</h2>

        <div
          v-for="group in eventsByDay"
          :key="group.day"
          class="day-section"
          :class="{ 'is-picture-row': group.day === 'Sunday' }"
        >
          <h3 class="day-title">{{ group.day }}</h3>

          <ul class="meeting-grid">
            <li v-for="event in group.events" :key="event.id" class="meeting-item">
              <div v-if="event.image" class="meeting-image-wrap">
                <img
                  :src="event.image"
                  :alt="event.imageAlt ?? ''"
                  class="meeting-image"
                  loading="lazy"
                />
              </div>

              <div class="meeting-main">
                <span class="meeting-time">{{ event.time }}</span>

                <NuxtLink
                  v-if="event.url"
                  :to="event.url"
                  :target="isExternalUrl(event.url) ? '_blank' : undefined"
                  :rel="isExternalUrl(event.url) ? 'noopener noreferrer' : undefined"
                  class="event-title is-link"
                >
                  <span class="event-title-text">{{ event.title }}</span>
                </NuxtLink>
                <span v-else class="event-title">
                  <span class="event-title-text">{{ event.title }}</span>
                </span>

                <span v-if="event.note" class="event-note">{{ event.note }}</span>

                <p v-if="event.description" class="event-description">
                  {{ event.description }}
                </p>

                <div v-if="event.additionalLinks?.length" class="meeting-links">
                  <NuxtLink
                    v-for="(link, idx) in event.additionalLinks"
                    :key="idx"
                    :to="link.url"
                    :target="isExternalUrl(link.url) ? '_blank' : undefined"
                    :rel="isExternalUrl(link.url) ? 'noopener noreferrer' : undefined"
                    class="card-link"
                  >
                    {{ link.text }}
                  </NuxtLink>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="panel-calendar"
        role="tabpanel"
        aria-labelledby="tab-calendar"
        class="calendar-column"
        :class="{ 'is-inactive': activeTab !== 'calendar' }"
      >
        <div class="calendar-inner">
          <h2 class="column-heading">Calendar</h2>
          <div class="calendar-scroll">
            <whatsOnTable />
          </div>
        </div>
      </section>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';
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

function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

const tabs = [
  { id: 'weekly', label: 'Weekly Meetings' },
  { id: 'calendar', label: 'Calendar' }
] as const;

type TabId = (typeof tabs)[number]['id'];

// Change to 'calendar' if you'd rather open on the calendar (small screens only)
const activeTab = ref<TabId>('weekly');
const tabButtons = ref<HTMLButtonElement[]>([]);

// Arrow keys / Home / End move between tabs, as screen-reader users expect
function onTabKeydown(event: KeyboardEvent, currentId: TabId) {
  const index = tabs.findIndex((t) => t.id === currentId);
  let next = -1;

  if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
  else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = tabs.length - 1;

  if (next === -1) return;

  const nextTab = tabs[next];
  if (!nextTab) return;

  event.preventDefault();
  activeTab.value = nextTab.id;
  nextTick(() => tabButtons.value[next]?.focus());
}

const eventsByDay = computed(() => {
  const groups = new Map<string, typeof eventCardsData>();

  for (const event of eventCardsData) {
    const dayEvents = groups.get(event.day) ?? [];
    dayEvents.push(event);
    groups.set(event.day, dayEvents);
  }

  return Array.from(groups.entries()).map(([day, events]) => ({ day, events }));
});
</script>

<style scoped>
.whats-on-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0.5rem;
}

/* Tabs, styled as buttons (small screens) */
.tabs {
  display: flex;
  gap: 0.5rem;
  margin: 0.75rem 0 1.25rem;
}

.tab-btn {
  flex: 1;
  padding: 0.7rem 0.75rem;
  font: inherit;
  font-weight: 600;
  color: #0369a1;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.tab-btn:hover {
  border-color: #0369a1;
  background-color: #f0f9ff;
}

.tab-btn.active {
  color: #ffffff;
  background-color: #0369a1;
  border-color: #0369a1;
}

.tab-btn:focus-visible {
  outline: 2px solid #0284c7;
  outline-offset: 2px;
}

.whats-on-layout {
  display: block;
}

.weekly-column,
.calendar-column {
  min-width: 0;
}

/* Small screens: the tabs label each panel, so the heading is screen-reader only */
.column-heading {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Only one panel at a time on small screens */
.is-inactive {
  display: none;
}

/* Weekly meetings: day label on the left, meetings in a grid on the right */
.day-section {
  display: grid;
  grid-template-columns: 7.5rem 1fr;
  gap: 0.75rem 1.5rem;
  padding: 1.1rem 0 1.4rem;
  border-top: 2px solid #ddd5cb;
}

.day-section:first-of-type {
  border-top: none;
  padding-top: 0.25rem;
}

.day-title {
  margin: 0;
  font-size: 1.35rem;
  line-height: 1.2;
  color: #0369a1;
}

.meeting-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
  gap: 0.5rem;
}

.meeting-item {
  display: flex;
  align-items: flex-start;
  gap: 0.25rem;
  min-width: 0;
  overflow: hidden; /* clips the photo to the tile's rounded corners */
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

/* The photo fills the full height of the tile (like a cover image) and is
   absolutely positioned inside the wrapper, so its own dimensions never
   affect the tile height. */
.meeting-image-wrap {
  position: relative;
  flex: 0 0 120px;
  width: 120px;
  align-self: stretch;
}

.meeting-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.meeting-main {
  flex: 1;
  min-width: 0;
  padding: 0.5rem;
}

.meeting-time {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: #0369a1;
}

.event-title {
  display: block;
  font-weight: 600;
  font-size: 1.05rem;
  line-height: 1.3;
  text-decoration: none;
  color: #0f172a;
}

.event-title.is-link:hover,
.event-title.is-link:focus-visible {
  color: #0284c7;
}

.event-title.is-link:hover .event-title-text,
.event-title.is-link:focus-visible .event-title-text {
  text-decoration: underline;
}

.event-note {
  display: inline-block;
  margin-top: 0.3rem;
  font-size: 0.78rem;
  background-color: #104268;
  color: #fafafa;
  padding: 0.12rem 0.45rem;
  border-radius: 4px;
}

.event-description {
  margin: 0.35rem 0 0;
  font-size: 0.875rem;
  color: #475569;
  line-height: 1.4;
}

.meeting-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 0.4rem;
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

/* Wide screens: no tabs, calendar sits alongside and stays in view while you scroll */
@media (min-width: 1100px) {
  .whats-on-container {
    max-width: 1240px;
  }

  .tabs {
    display: none;
  }

  .whats-on-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 360px;
    gap: 2rem;
    align-items: stretch;
  }

  /* Both panels always visible here, whatever tab was last picked */
  .is-inactive {
    display: block;
  }

  /* Picture-row variant (Sunday), wide layout only: label above,
     all cards in one row, image on top. Below 1100px (when the tabs
     show) Sunday uses the normal card layout like the other days. */
  .is-picture-row {
    grid-template-columns: 1fr;
  }

  .is-picture-row .meeting-grid {
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  }

  .is-picture-row .meeting-item {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
  }

  .is-picture-row .meeting-image-wrap {
    flex: none;
    width: 100%;
    align-self: auto;
    aspect-ratio: 4 / 3;
  }

  .column-heading {
    position: static;
    width: auto;
    height: auto;
    margin: 0 0 1rem;
    padding-bottom: 0.5rem;
    overflow: visible;
    clip: auto;
    white-space: normal;
    font-size: 1.25rem;
    color: #0f172a;
    border-bottom: 2px solid #ddd5cb;
  }

  /* The column is as tall as the weekly list; the calendar scrolls inside it.
     The inner box is absolutely positioned so the table's own height
     never stretches the row. */
  .calendar-column {
    position: relative;
    min-height: 24rem;
    border-left: 1px solid #64748b;
    margin-bottom: 1.5rem;
  }

  .calendar-inner {
    position: absolute;
    inset: 0 0 0 1.75rem;
    display: flex;
    flex-direction: column;
  }

  .column-heading {
    flex: none;
  }

  .calendar-scroll {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding-right: 0.25rem;
  }
}

@media (max-width: 700px) {
  .day-section {
    grid-template-columns: 1fr;
    gap: 0.6rem;
  }
}

@media (max-width: 480px) {
  .meeting-image-wrap {
    flex-basis: 96px;
    width: 96px;
  }
}
</style>