import { ref, computed, toValue, type MaybeRefOrGetter } from 'vue'
import type { PodcastItem } from '~/types/SermonPodcasts'
import { BIBLE_BOOKS } from './useScriptureParser'

export const DURATION_PADDING = 3   // minutes added beyond the shortest/longest sermon
export const DURATION_ROUND_TO = 5  // bounds snap to multiples of this (also the slider step)

// Accepts seconds (number or "1830") or "MM:SS" / "HH:MM:SS"
const toMinutes = (d: unknown): number | null => {
  if (d == null || d === '') return null
  const parts = String(d).split(':').map(Number)
  if (parts.length > 3 || parts.some(Number.isNaN)) return null

  const [a = 0, b = 0, c = 0] = parts
  const seconds =
    parts.length === 1 ? a :
    parts.length === 2 ? a * 60 + b :
    a * 3600 + b * 60 + c
  return seconds / 60
}

// Change this if duration lives elsewhere
const episodeMinutes = (ep: PodcastItem) => {
  const e = ep as any
  return toMinutes(
    e.duration ??
    e.itunes?.duration ??
    e.itunesDuration ??
    e['itunes:duration'] ??
    e.parsedSnippet?.duration
  )
}

const sortedCounts = (counts: Record<string, number>) =>
  Object.entries(counts).sort((a, b) => b[1] - a[1])

export function useSermonFilters(source: MaybeRefOrGetter<PodcastItem[]>) {
  const episodes = computed(() => toValue(source))

  const searchQuery = ref('')
  const selectedSpeakers = ref<string[]>([])
  const selectedSeries = ref<string[]>([])
  const selectedBooks = ref<string[]>([])

  // --- Duration ---
  const durationBounds = computed<[number, number]>(() => {
    const mins = episodes.value
      .map(episodeMinutes)
      .filter((m): m is number => m !== null)
    if (!mins.length) return [0, 0]

    const lo = Math.floor((Math.min(...mins) - DURATION_PADDING) / DURATION_ROUND_TO) * DURATION_ROUND_TO
    const hi = Math.ceil((Math.max(...mins) + DURATION_PADDING) / DURATION_ROUND_TO) * DURATION_ROUND_TO
    return [Math.max(0, lo), hi]
  })

  const hasDurationRange = computed(() => durationBounds.value[1] >= durationBounds.value[0])
  const durationRange = ref<[number, number]>([...durationBounds.value])

  const durationActive = computed(
    () =>
      hasDurationRange.value &&
      (durationRange.value[0] > durationBounds.value[0] ||
        durationRange.value[1] < durationBounds.value[1]),
  )

  const resetDuration = () => {
    durationRange.value = [...durationBounds.value]
  }

  // --- Options ---
  const activeFilterCount = computed(
    () =>
      selectedSpeakers.value.length +
      selectedSeries.value.length +
      selectedBooks.value.length +
      (durationActive.value ? 1 : 0),
  )

  const distinctSpeakers = computed(() => {
    const counts: Record<string, number> = {}
    for (const ep of episodes.value) {
      const name = ep.parsedSnippet?.speaker?.name
      if (!name) continue
      counts[name] = (counts[name] ?? 0) + 1
    }
    return sortedCounts(counts).map(([speaker, count]) => ({ speaker, count }))
  })

  const distinctSeries = computed(() => {
    const counts: Record<string, number> = {}
    for (const ep of episodes.value) {
      for (const tag of ep.parsedSnippet?.series ?? []) {
        counts[tag] = (counts[tag] ?? 0) + 1
      }
    }
    return sortedCounts(counts).map(([series, count]) => ({ series, count }))
  })

  // Only books that actually appear, in Bible order
  const distinctBooks = computed(() => {
    const counts: Record<string, number> = {}
    for (const ep of episodes.value) {
      for (const book of ep.parsedSnippet?.booksUsed ?? []) {
        counts[book] = (counts[book] ?? 0) + 1
      }
    }
    return BIBLE_BOOKS
      .filter(book => counts[book])
      .map(book => ({ book, count: counts[book] as number }))
  })

  // --- Result ---
  const matchingEpisodes = computed(() => {
    const query = searchQuery.value.toLowerCase().trim()
    const [minDur, maxDur] = durationRange.value
    return episodes.value.filter(ep => {
      const matchesQuery = query
        ? ep.title.toLowerCase().includes(query) ||
          ep.pubDate?.toLowerCase().includes(query) ||
          ep.parsedSnippet?.speaker?.name?.toLowerCase().includes(query) ||
          ep.parsedSnippet?.passage?.toLowerCase().includes(query)
        : true
      const matchesSpeaker = selectedSpeakers.value.length
        ? selectedSpeakers.value.includes(ep.parsedSnippet?.speaker?.name ?? '')
        : true
      const matchesSeries = selectedSeries.value.length
        ? selectedSeries.value.some(tag => ep.parsedSnippet?.series?.includes(tag))
        : true
      const matchesBooks = selectedBooks.value.length
        ? selectedBooks.value.some(book => ep.parsedSnippet?.booksUsed?.includes(book))
        : true
      // Episodes with no duration are kept so feed gaps don't hide sermons
      const mins = episodeMinutes(ep)
      const matchesDuration = !durationActive.value || mins === null || (mins >= minDur && mins <= maxDur)
      return matchesQuery && matchesSpeaker && matchesSeries && matchesBooks && matchesDuration
    })
  })

  const clearFilters = () => {
    searchQuery.value = ''
    selectedSpeakers.value = []
    selectedSeries.value = []
    selectedBooks.value = []
    resetDuration()
  }

  return {
    searchQuery, selectedSpeakers, selectedSeries, selectedBooks,
    durationRange, durationBounds, hasDurationRange, durationActive, resetDuration,
    activeFilterCount, distinctSpeakers, distinctSeries, distinctBooks,
    matchingEpisodes, clearFilters,
  }
}