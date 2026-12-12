<template>
  <div class="sermon-filters">
    <div :class="{ 'filters-container': true, 'container-open': filtersOpen }">
      <!-- Mobile only: one toggle that reveals all the filters -->
      <button class="dropdown-toggle filters-toggle" @click="filtersOpen = !filtersOpen">
        <span class="checkbox-label">
          Filters
          <span v-if="activeFilterCount" class="active-badge">{{ activeFilterCount }}</span>
        </span>
        <span class="chevron" :class="{ open: filtersOpen }">&#8250;</span>
      </button>

      <!-- v-show (not v-if) so desktop CSS can keep it visible, including on the static build -->
      <div v-show="filtersOpen" class="filters-dropdown">
        <!-- Speakers -->
        <div class="checkbox-group">
          <button class="dropdown-toggle" @click="speakersOpen = !speakersOpen">
            <span class="checkbox-label">
              Speakers
              <span v-if="selectedSpeakers.length" class="active-badge">{{ selectedSpeakers.length }}</span>
            </span>
            <span class="chevron" :class="{ open: speakersOpen }">&#8250;</span>
          </button>
          <div v-if="speakersOpen" class="checkbox-items">
            <label v-for="speakerObj in distinctSpeakers" :key="speakerObj.speaker">
              <input type="checkbox" :value="speakerObj.speaker" v-model="selectedSpeakers" />
              {{ speakerObj.speaker }} ({{ speakerObj.count }})
            </label>
          </div>
        </div>

        <!-- Series -->
        <div class="checkbox-group">
          <button class="dropdown-toggle" @click="seriesOpen = !seriesOpen">
            <span class="checkbox-label">
              Series
              <span v-if="selectedSeries.length" class="active-badge">{{ selectedSeries.length }}</span>
            </span>
            <span class="chevron" :class="{ open: seriesOpen }">&#8250;</span>
          </button>
          <div v-if="seriesOpen" class="checkbox-items">
            <label v-for="series in distinctSeries" :key="series.series">
              <input type="checkbox" :value="series.series" v-model="selectedSeries" />
              {{ series.series }} ({{ series.count }})
            </label>
          </div>
        </div>

        <!-- Bible books -->
        <div class="checkbox-group">
          <button class="dropdown-toggle" @click="booksOpen = !booksOpen">
            <span class="checkbox-label">
              Bible Book
              <span v-if="selectedBooks.length" class="active-badge">{{ selectedBooks.length }}</span>
            </span>
            <span class="chevron" :class="{ open: booksOpen }">&#8250;</span>
          </button>
          <div v-if="booksOpen" class="checkbox-items">
            <label v-for="bookObj in distinctBooks" :key="bookObj.book">
              <input type="checkbox" :value="bookObj.book" v-model="selectedBooks" />
              {{ bookObj.book }} ({{ bookObj.count }})
            </label>
          </div>
        </div>

        <!-- Duration -->
        <div v-if="hasDurationRange" class="checkbox-group">
          <button class="dropdown-toggle" @click="durationOpen = !durationOpen">
            <span class="checkbox-label">
              Duration
              <span v-if="durationActive" class="active-badge">1</span>
            </span>
            <span class="chevron" :class="{ open: durationOpen }">&#8250;</span>
          </button>
          <div v-if="durationOpen" class="duration-panel">
            <DurationRangeSlider
              v-model="durationRange"
              :bounds="durationBounds"
              :step="DURATION_ROUND_TO"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import DurationRangeSlider from './DurationRangeSlider.vue'
import { DURATION_ROUND_TO, type useSermonFilters } from '../../composables/useSermonFilters'

const props = defineProps<{
  filters: ReturnType<typeof useSermonFilters>
}>()

// Destructuring keeps the refs, so v-model and auto-unwrapping in the template still work
const {
  selectedSpeakers, selectedSeries, selectedBooks,
  durationRange, durationBounds, hasDurationRange, durationActive,
  activeFilterCount, distinctSpeakers, distinctSeries, distinctBooks,
} = props.filters

// filtersOpen only matters on mobile; on desktop the filters are always shown
const filtersOpen = ref(false)
const speakersOpen = ref(false)
const seriesOpen = ref(false)
const booksOpen = ref(false)
const durationOpen = ref(false)
</script>

<style scoped>
/* Everything inside sizes itself including padding and borders,
   which is what stops the sideways scroll */
.sermon-filters,
.sermon-filters * {
  box-sizing: border-box;
}

.sermon-filters {
  min-width: 0;
  max-width: 100%;
  margin-top: 1.5rem; /* space under the audio player */
}

.filters-container {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid transparent;
  border-radius: 8px;
  transition: border-color 0.3s ease;
}

.filters-container.container-open {
  border-color: #000;
}

.checkbox-group {
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-bottom: 0.5rem;
}

/* Gap between the "Filters" toggle and the filters below it (mobile) */
.filters-dropdown {
  margin-top: 0.5rem;
}

.dropdown-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.dropdown-toggle:hover { background: #ebebeb; }

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: bold;
}

.active-badge {
  background: #0077cc;
  color: white;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.1rem 0.45rem;
  line-height: 1.4;
}

.chevron {
  font-size: 1.2rem;
  display: inline-block;
  transform: rotate(0deg);
  transition: transform 0.25s ease;
}
.chevron.open { transform: rotate(90deg); }

.checkbox-items {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  max-height: 160px;
  overflow-x: hidden;
  overflow-y: auto;
  padding: 0.6rem 0.75rem;
  border: 1px solid #ddd;
  border-top: none;
  border-radius: 0 0 8px 8px;
  background: #fafafa;
  scrollbar-width: thin;
  scrollbar-color: #ddd transparent;
}
.checkbox-items::-webkit-scrollbar { width: 4px; }
.checkbox-items::-webkit-scrollbar-track { background: transparent; }
.checkbox-items::-webkit-scrollbar-thumb { background: #ddd; border-radius: 4px; }

.checkbox-items label {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  min-width: 0;
  font-size: 0.9rem;
  overflow-wrap: anywhere; /* long series names wrap instead of widening the column */
  cursor: pointer;
  user-select: none;
}

/* Matches the look of .checkbox-items, but no scroll cap */
.duration-panel {
  padding: 0.75rem 0.75rem 0.25rem;
  border: 1px solid #ddd;
  border-top: none;
  border-radius: 0 0 8px 8px;
  background: #fafafa;
}

/* Desktop: no outer "Filters" toggle, just the individual filters, each collapsible */
@media (min-width: 1024px) {
  .filters-toggle {
    display: none;
  }

  .filters-dropdown {
    display: block !important; /* overrides v-show's inline display:none */
    margin-top: 0;
  }

  .filters-container,
  .filters-container.container-open {
    padding: 0;
    border-color: transparent;
  }

  /* Two columns reading left-to-right, in a short box that scrolls vertically */
  .checkbox-items {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-content: start;
    column-gap: 1rem;
    max-height: 10rem; /* raise this to show more before it scrolls */
  }
}
</style>