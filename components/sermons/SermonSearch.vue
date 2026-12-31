<template>
  <div class="sermon-search">
    <input
      v-model="searchQuery"
      type="text"
      placeholder="Search sermons..."
      class="search-input"
    />

    <!-- Active filter chips, shown under the search bar -->
    <div v-if="activeFilterCount" class="active-filters">
      <div class="filter-chips">
        <!-- Years -->
        <button
          v-for="year in selectedYears"
          :key="`year-${year}`"
          class="filter-chip"
          @click="selectedYears = selectedYears.filter(y => y !== year)"
        >
          {{ year }} <span>&times;</span>
        </button>

        <!-- Months (formatted as e.g. "December 2021") -->
        <button
          v-for="monthKey in selectedMonths"
          :key="`month-${monthKey}`"
          class="filter-chip"
          @click="selectedMonths = selectedMonths.filter(m => m !== monthKey)"
        >
          {{ formatMonthChip(monthKey) }} <span>&times;</span>
        </button>

        <!-- Speakers -->
        <button
          v-for="speaker in selectedSpeakers"
          :key="`speaker-${speaker}`"
          class="filter-chip"
          @click="selectedSpeakers = selectedSpeakers.filter(s => s !== speaker)"
        >
          {{ speaker }} <span>&times;</span>
        </button>

        <!-- Series -->
        <button
          v-for="series in selectedSeries"
          :key="`series-${series}`"
          class="filter-chip"
          @click="selectedSeries = selectedSeries.filter(s => s !== series)"
        >
          {{ series }} <span>&times;</span>
        </button>

        <!-- Bible Books -->
        <button
          v-for="book in selectedBooks"
          :key="`book-${book}`"
          class="filter-chip"
          @click="selectedBooks = selectedBooks.filter(b => b !== book)"
        >
          {{ book }} <span>&times;</span>
        </button>

        <!-- Duration -->
        <button v-if="durationActive" class="filter-chip" @click="resetDuration">
          {{ durationRange[0] }}–{{ durationRange[1] }} min <span>&times;</span>
        </button>
      </div>
      <button @click="clearFilters" class="clear-all">Clear all</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { useSermonFilters } from '../../composables/useSermonFilters'

const props = defineProps<{
  filters: ReturnType<typeof useSermonFilters>
}>()

// Destructuring keeps the refs, so v-model and auto-unwrapping in the template still work
const {
  searchQuery, selectedSpeakers, selectedSeries, selectedBooks, selectedYears, selectedMonths,
  durationRange, durationActive, resetDuration,
  activeFilterCount, clearFilters,
} = props.filters

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

// Converts "2021-12" to "December 2021" for friendly chip label
function formatMonthChip(monthKey: string): string {
  const [year, monthStr] = monthKey.split('-')
  const monthIdx = parseInt(monthStr ?? '', 10) - 1
  const monthName = MONTH_NAMES[monthIdx] ?? ''
  return year && monthName ? `${monthName} ${year}` : monthKey
}
</script>

<style scoped>
.sermon-search,
.sermon-search * {
  box-sizing: border-box;
}

/* Same width and side padding as the cards below, so the edges line up */
.sermon-search {
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 600px;
  margin: 0 auto;
  padding: 0 20px;
}

.search-input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s ease;
}
.search-input:focus { border-color: #66aaff; }

.active-filters {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 4px 0;
}

.filter-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  flex: 1;
  min-width: 0;
}

.filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  background: #e8f0fe;
  color: #1a56cc;
  border: none;
  border-radius: 999px;
  padding: 3px 10px 3px 12px;
  font-size: 0.8rem;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease;
}
.filter-chip:hover { background: #d0e2fc; }
.filter-chip span { font-size: 1rem; line-height: 1; opacity: 0.7; }

.clear-all {
  background: none;
  border: none;
  color: #999;
  font-size: 0.8rem;
  cursor: pointer;
  white-space: nowrap;
  text-decoration: underline;
  text-underline-offset: 2px;
  padding: 0 4px;
}
.clear-all:hover { color: #555; }
</style>