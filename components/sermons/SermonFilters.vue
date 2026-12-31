<template>
  <div class="sermon-filters" :class="{ 'is-open': filtersOpen }">
    <!-- Mobile only (< 768px): collapses the entire filter panel -->
    <button
      type="button"
      class="group-toggle filters-toggle"
      :aria-expanded="filtersOpen"
      @click="filtersOpen = !filtersOpen"
    >
      <span>
        Filters
        <span v-if="activeFilterCount" class="count">{{ activeFilterCount }}</span>
      </span>
      <span aria-hidden="true">{{ filtersOpen ? '−' : '+' }}</span>
    </button>

    <!-- Always visible on tablet/desktop (>= 768px); revealed inside the container on mobile -->
    <div v-show="filtersOpen" class="filters-dropdown">
      <!-- 1. DATE GROUP -->
      <div class="group">
        <button
          type="button"
          class="group-toggle"
          :aria-expanded="openSection === 'date'"
          @click="toggleSection('date')"
        >
          <span>
            Date
            <span v-if="selectedYears.length || selectedMonths.length" class="count">
              {{ selectedYears.length + selectedMonths.length }}
            </span>
          </span>
          <span aria-hidden="true">{{ openSection === 'date' ? '−' : '+' }}</span>
        </button>

        <div v-if="openSection === 'date'" class="options">
          <template v-for="yNode in distinctDateTree" :key="yNode.year">
            <!-- Unified Year row -->
            <div
              class="filter year-row"
              :class="{ active: selectedYears.includes(yNode.year) }"
            >
              <label class="year-select">
                <input
                  v-model="selectedYears"
                  type="checkbox"
                  :value="yNode.year"
                />
                <span>{{ yNode.year }}</span>
                <span class="count">{{ yNode.count }}</span>
              </label>

              <button
                type="button"
                class="year-expand"
                :aria-expanded="openYear === yNode.year"
                :aria-label="`Toggle months for ${yNode.year}`"
                @click="toggleYear(yNode.year)"
              >
                <span aria-hidden="true">{{ openYear === yNode.year ? '−' : '+' }}</span>
              </button>
            </div>

            <!-- Granular Months inside Year -->
            <div v-if="openYear === yNode.year" class="months-grid">
              <label
                v-for="mNode in yNode.months"
                :key="mNode.monthKey"
                class="filter month-pill"
                :class="{ active: selectedMonths.includes(mNode.monthKey) }"
              >
                <input
                  v-model="selectedMonths"
                  type="checkbox"
                  :value="mNode.monthKey"
                />
                <span>{{ mNode.name }}</span>
                <span class="count">{{ mNode.count }}</span>
              </label>
            </div>
          </template>
        </div>
      </div>

      <!-- 2. OTHER GROUPS (Speakers, Series, Bible book) -->
      <div v-for="group in groups" :key="group.title" class="group">
        <button
          type="button"
          class="group-toggle"
          :aria-expanded="openSection === group.title"
          @click="toggleSection(group.title)"
        >
          <span class="group-label">
            <img
              v-if="getSpeakerAvatar(group)"
              :src="getSpeakerAvatar(group)!"
              :alt="group.selected.value[0]"
              class="avatar"
              width="28"
              height="28"
              loading="lazy"
            />
            <span>{{ group.title }}</span>
            <span v-if="group.selected.value.length" class="count">{{ group.selected.value.length }}</span>
          </span>
          <span aria-hidden="true">{{ openSection === group.title ? '−' : '+' }}</span>
        </button>

        <div v-if="openSection === group.title" class="options">
          <label
            v-for="option in group.options.value"
            :key="option.value"
            class="filter"
            :class="{ active: group.selected.value.includes(option.value) }"
          >
            <input v-model="group.selected.value" type="checkbox" :value="option.value" />
            <span class="group-label">
              <img
                v-if="group.title === 'Speakers' && SPEAKER_AVATARS[option.value]"
                :src="SPEAKER_AVATARS[option.value]"
                alt=""
                class="avatar"
                width="28"
                height="28"
                loading="lazy"
              />
              <span class="option-label">{{ option.value }}</span>
            </span>
            <span class="count">{{ option.count }}</span>
          </label>
        </div>
      </div>

      <!-- 3. DURATION GROUP -->
      <div v-if="hasDurationRange" class="group">
        <button
          type="button"
          class="group-toggle"
          :aria-expanded="openSection === 'duration'"
          @click="toggleSection('duration')"
        >
          <span>Duration <span v-if="durationActive" class="count">1</span></span>
          <span aria-hidden="true">{{ openSection === 'duration' ? '−' : '+' }}</span>
        </button>
        <div v-if="openSection === 'duration'" class="duration-panel">
          <DurationRangeSlider v-model="durationRange" :bounds="durationBounds" :step="DURATION_ROUND_TO" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import DurationRangeSlider from './DurationRangeSlider.vue'
import { DURATION_ROUND_TO, type useSermonFilters } from '../../composables/useSermonFilters'

const props = defineProps<{
  filters: ReturnType<typeof useSermonFilters>
}>()

const {
  selectedSpeakers, selectedSeries, selectedBooks, selectedYears, selectedMonths,
  durationRange, durationBounds, hasDurationRange, durationActive,
  activeFilterCount, distinctSpeakers, distinctSeries, distinctBooks, distinctDateTree,
} = props.filters

const SPEAKER_AVATARS: Record<string, string> = {
  'Pastor Paul Relf': '/images/leaders/PR-8258-320.webp',
}

const groups = [
  {
    title: 'Speakers',
    selected: selectedSpeakers,
    options: computed(() => distinctSpeakers.value.map(s => ({ value: s.speaker, count: s.count }))),
  },
  {
    title: 'Series',
    selected: selectedSeries,
    options: computed(() => distinctSeries.value.map(s => ({ value: s.series, count: s.count }))),
  },
  {
    title: 'Bible book',
    selected: selectedBooks,
    options: computed(() => distinctBooks.value.map(b => ({ value: b.book, count: b.count }))),
  },
]

const getSpeakerAvatar = (group: (typeof groups)[number]): string | undefined => {
  if (group.title !== 'Speakers' || group.selected.value.length !== 1) {
    return undefined
  }
  const speaker = group.selected.value[0]
  return speaker ? SPEAKER_AVATARS[speaker] : undefined
}

const filtersOpen = ref(false)

// Only one top-level filter group expanded at any time
const openSection = ref<string | null>(null)
const toggleSection = (section: string) => {
  openSection.value = openSection.value === section ? null : section
}

// Only one year expanded at a time inside Date
const openYear = ref<string | null>(null)
const toggleYear = (year: string) => {
  openYear.value = openYear.value === year ? null : year
}
</script>

<style scoped>
.sermon-filters,
.sermon-filters * {
  box-sizing: border-box;
}

/* Mobile (< 768px): unified card container holding the Filters header + sections */
.sermon-filters {
  --line: color-mix(in srgb, currentColor 18%, transparent);
  min-width: 0;
  max-width: 100%;
  margin-top: 1.5rem;
  border: 1px solid var(--line);
  border-radius: 0.75rem;
  background: color-mix(in srgb, currentColor 2%, transparent);
  overflow: hidden;
}

.filter {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 44px;
  margin: 0;
  padding: 0.35rem 0.9rem;
  font: inherit;
  font-size: 0.9rem;
  color: inherit;
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
  cursor: pointer;
  user-select: none;
  transition: background-color 0.15s ease, border-color 0.15s ease;
}

.filter:hover {
  background: color-mix(in srgb, currentColor 5%, transparent);
}

.filter.active {
  background: color-mix(in srgb, currentColor 12%, transparent);
  border-color: currentColor;
}

.count {
  margin-left: 0.25rem;
  font-weight: 400;
  opacity: 0.65;
}

.group {
  border-bottom: 1px solid var(--line);
}

.group:last-child {
  border-bottom: 0;
}

.group-toggle {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 1rem;
  font: inherit;
  font-weight: 600;
  color: inherit;
  text-align: left;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.group-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
}

.option-label {
  font-size: clamp(0.75rem, 1vw, 0.85rem);
}

.avatar {
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.filters-toggle {
  background: color-mix(in srgb, currentColor 4%, transparent);
}

.sermon-filters.is-open .filters-toggle {
  border-bottom: 1px solid var(--line);
}

.filters-dropdown {
  padding: 0 0.75rem 0.25rem;
}

/* Small mobile: one option per row, scrolling when the list is long */
.options {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 0.5rem;
  max-height: 12rem;
  padding: 4px 4px 0.75rem;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: thin;
}

.options .filter {
  position: relative;
  min-width: 0;
  overflow-wrap: anywhere;
}

/* Hidden visually, still accessible for keyboard & screen readers */
.options input {
  position: absolute;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}

.filter:has(:focus-visible),
button:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

/* Single unified container for Year selection + inline +/- toggle */
.options .year-row {
  padding: 0;
  gap: 0;
  overflow: hidden;
  cursor: default;
}

.year-select {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  min-height: 42px;
  padding: 0.35rem 0.65rem 0.35rem 0.9rem;
  cursor: pointer;
}

.year-expand {
  display: flex;
  align-items: center;
  justify-content: center;
  align-self: stretch;
  width: 34px;
  padding: 0;
  font: inherit;
  font-weight: 600;
  color: inherit;
  background: transparent;
  border: 0;
  border-left: 1px solid var(--line);
  cursor: pointer;
  opacity: 0.75;
}

.year-expand:hover {
  opacity: 1;
  background: color-mix(in srgb, currentColor 6%, transparent);
}

.months-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
  padding: 0.5rem;
  background: color-mix(in srgb, currentColor 3%, transparent);
  border: 1px solid var(--line);
  border-radius: 0.5rem;
}

.options .month-pill {
  min-height: 36px;
  padding: 0.25rem 0.75rem;
  font-size: 0.85rem;
}

.duration-panel {
  padding: 0 0.25rem 0.85rem;
}

/* Mobile L and up (>= 425px): two columns */
@media (min-width: 425px) {
  .options {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .months-grid {
    grid-column: 1 / -1;
  }
}

/* Tablet & Desktop (>= 768px): remove outer mobile card, show flat sidebar sections */
@media (min-width: 768px) {
  .sermon-filters {
    border: 0;
    border-radius: 0;
    background: transparent;
    overflow: visible;
  }

  .filters-toggle {
    display: none;
  }

  .filters-dropdown {
    display: block !important;
    padding: 0;
  }

  .group:last-child {
    border-bottom: 1px solid var(--line);
  }

  .group-toggle {
    padding: 1rem 0;
  }

  .months-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .options {
    max-height: 10rem;
  }
}
</style>