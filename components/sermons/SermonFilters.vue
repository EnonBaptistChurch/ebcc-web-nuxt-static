<template>
  <div class="sermon-filters">
    <!-- Mobile only: one toggle that reveals all the filters -->
    <button
      type="button"
      class="filter filters-toggle"
      :class="{ active: filtersOpen }"
      :aria-expanded="filtersOpen"
      @click="filtersOpen = !filtersOpen"
    >
      <span>Filters</span>
      <span v-if="activeFilterCount" class="count">{{ activeFilterCount }}</span>
    </button>

    <!-- v-show (not v-if) so desktop CSS can keep it visible, including on the static build -->
    <div v-show="filtersOpen" class="filters-dropdown">
      <div v-for="group in groups" :key="group.title" class="group">
        <button type="button" class="group-toggle" :aria-expanded="group.open" @click="group.open = !group.open">
          <span>{{ group.title }} <span v-if="group.selected.length" class="count">{{ group.selected.length }}</span></span>
          <span aria-hidden="true">{{ group.open ? '−' : '+' }}</span>
        </button>

        <div v-if="group.open" class="options">
          <label
            v-for="option in group.options"
            :key="option.value"
            class="filter"
            :class="{ active: group.selected.includes(option.value) }"
          >
            <input v-model="group.selected" type="checkbox" :value="option.value" />
            <span>{{ option.value }}</span>
            <span class="count">{{ option.count }}</span>
          </label>
        </div>
      </div>

      <div v-if="hasDurationRange" class="group">
        <button type="button" class="group-toggle" :aria-expanded="durationOpen" @click="durationOpen = !durationOpen">
          <span>Duration <span v-if="durationActive" class="count">1</span></span>
          <span aria-hidden="true">{{ durationOpen ? '−' : '+' }}</span>
        </button>
        <div v-if="durationOpen" class="duration-panel">
          <DurationRangeSlider v-model="durationRange" :bounds="durationBounds" :step="DURATION_ROUND_TO" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import DurationRangeSlider from './DurationRangeSlider.vue'
import { DURATION_ROUND_TO, type useSermonFilters } from '../../composables/useSermonFilters'

const props = defineProps<{
  filters: ReturnType<typeof useSermonFilters>
}>()

// Destructuring keeps the refs, so v-model and auto-unwrapping still work
const {
  selectedSpeakers, selectedSeries, selectedBooks,
  durationRange, durationBounds, hasDurationRange, durationActive,
  activeFilterCount, distinctSpeakers, distinctSeries, distinctBooks,
} = props.filters

// reactive() unwraps the refs, and writing to group.selected updates the original ref
const groups = [
  reactive({
    title: 'Speakers',
    open: false,
    selected: selectedSpeakers,
    options: computed(() => distinctSpeakers.value.map(s => ({ value: s.speaker, count: s.count }))),
  }),
  reactive({
    title: 'Series',
    open: false,
    selected: selectedSeries,
    options: computed(() => distinctSeries.value.map(s => ({ value: s.series, count: s.count }))),
  }),
  reactive({
    title: 'Bible book',
    open: false,
    selected: selectedBooks,
    options: computed(() => distinctBooks.value.map(b => ({ value: b.book, count: b.count }))),
  }),
]

// filtersOpen only matters on mobile; on desktop the filters are always shown
const filtersOpen = ref(false)
const durationOpen = ref(false)
</script>

<style scoped>
.sermon-filters,
.sermon-filters * {
  box-sizing: border-box;
}

.sermon-filters {
  --line: color-mix(in srgb, currentColor 18%, transparent);
  min-width: 0;
  max-width: 100%;
  margin-top: 1.5rem; /* space under the audio player */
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
  border-radius: 999px;
  cursor: pointer;
  user-select: none;
}

.filter.active {
  background: color-mix(in srgb, currentColor 12%, transparent);
  border-color: currentColor;
}

.filters-toggle { width: 100%; }

.count { margin-left: 0.25rem; font-weight: 400; opacity: 0.65; }

.group { border-bottom: 1px solid var(--line); }

.group-toggle {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  padding: 1rem 0;
  font: inherit;
  font-weight: 600;
  color: inherit;
  text-align: left;
  background: transparent;
  border: 0;
  cursor: pointer;
}

/* Mobile: one swipeable row per group */
.options {
  display: flex;
  gap: 0.5rem;
  padding: 4px 4px 0.75rem;
  overflow-x: auto;
}

.options .filter { position: relative; white-space: nowrap; }

/* Hidden visually, still there for keyboard and screen reader users */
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

.duration-panel { padding: 0 0.25rem 0.5rem; }

/* Desktop: filters always shown, options stacked like the FAQ sidebar */
@media (min-width: 1024px) {
  .filters-toggle { display: none; }

  .filters-dropdown {
    display: block !important; /* overrides v-show's inline display:none */
  }

  .options {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-content: start;
    max-height: 18rem;
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: thin;
  }

  .options .filter {
    border-radius: 0.5rem;
    white-space: normal;
    overflow-wrap: anywhere;
  }
}
</style>