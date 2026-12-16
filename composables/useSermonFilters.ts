import { ref, computed, toValue, type MaybeRefOrGetter } from 'vue'
import type { PodcastItem } from '~/types/SermonPodcasts'
import { BIBLE_BOOKS } from './useScriptureParser'

export const DURATION_PADDING = 3   // minutes added beyond the shortest/longest sermon
export const DURATION_ROUND_TO = 5  // bounds snap to multiples of this (also the slider step)

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
] as const

const MONTH_SHORTS = [
  'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'
] as const

interface MonthNode {
  monthKey: string
  name: string
  num: number
  count: number
}

interface YearNode {
  year: string
  count: number
  months: Record<string, MonthNode>
}

// Robust Date Parser: Handles "Sunday, 12 June 2022", "12 June 2022", DD/MM/YYYY (UK), and ISO
function parseSermonDate(dateVal: unknown): Date | null {
  if (!dateVal) return null
  const s = String(dateVal).trim()
  if (!s) return null

  const sLower = s.toLowerCase()

  // 1. Look for English month names first (e.g. "Sunday, 12 June 2022")
  let foundMonthIdx = -1
  for (let i = 0; i < MONTH_NAMES.length; i++) {
    const name = MONTH_NAMES[i]
    if (name && sLower.includes(name.toLowerCase())) {
      foundMonthIdx = i
      break
    }
  }
  if (foundMonthIdx === -1) {
    for (let i = 0; i < MONTH_SHORTS.length; i++) {
      const shortName = MONTH_SHORTS[i]
      if (shortName) {
        const regex = new RegExp(`\\b${shortName}\\b`, 'i')
        if (regex.test(sLower)) {
          foundMonthIdx = i
          break
        }
      }
    }
  }

  if (foundMonthIdx !== -1) {
    const yearMatch = s.match(/\b(20\d{2}|19\d{2})\b/)
    const dayMatch = s.match(/\b(\d{1,2})\b/)
    const yearStr = yearMatch?.[1]
    const dayStr = dayMatch?.[1]
    if (yearStr) {
      const year = parseInt(yearStr, 10)
      const day = dayStr ? parseInt(dayStr, 10) : 1
      return new Date(year, foundMonthIdx, day)
    }
  }

  // 2. Check for UK format: DD/MM/YYYY or DD-MM-YYYY (prevents 12/06/2022 parsing as Dec 6)
  const ukMatch = s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})/)
  if (ukMatch && ukMatch[1] && ukMatch[2] && ukMatch[3]) {
    const d = parseInt(ukMatch[1], 10)
    const m = parseInt(ukMatch[2], 10) - 1
    const y = parseInt(ukMatch[3], 10)
    if (m >= 0 && m < 12 && d >= 1 && d <= 31) {
      return new Date(y, m, d)
    }
  }

  // 3. Check for ISO: YYYY-MM-DD
  const isoMatch = s.match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (isoMatch && isoMatch[1] && isoMatch[2] && isoMatch[3]) {
    const y = parseInt(isoMatch[1], 10)
    const m = parseInt(isoMatch[2], 10) - 1
    const d = parseInt(isoMatch[3], 10)
    return new Date(y, m, d)
  }

  // Fallback
  const native = new Date(s)
  return isNaN(native.getTime()) ? null : native
}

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
  
  // Year & Month Selection
  const selectedYears = ref<string[]>([])       // e.g., ['2024']
  const selectedMonths = ref<string[]>([])      // e.g., ['2024-05', '2024-12']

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
  const dateFiltersActive = computed(() => selectedYears.value.length > 0 || selectedMonths.value.length > 0)
  
  const activeFilterCount = computed(
    () =>
      selectedSpeakers.value.length +
      selectedSeries.value.length +
      selectedBooks.value.length +
      (dateFiltersActive.value ? 1 : 0) +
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

  // Hierarchical Year -> Months data
  const distinctDateTree = computed(() => {
    const tree: Record<string, YearNode> = {}

    for (const ep of episodes.value) {
      const dateVal = ep.parsedSnippet?.date ?? ep.pubDate
      if (!dateVal) continue
      const date = parseSermonDate(dateVal)
      if (!date) continue

      const yStr = String(date.getFullYear())
      const mIdx = date.getMonth() // 0-11
      const mName = MONTH_NAMES[mIdx] ?? ''
      const mNumStr = String(mIdx + 1).padStart(2, '0')
      const monthKey = `${yStr}-${mNumStr}` // e.g. "2024-05"

      if (!tree[yStr]) {
        tree[yStr] = { year: yStr, count: 0, months: {} }
      }
      const yNode = tree[yStr]
      if (yNode) {
        yNode.count++

        if (!yNode.months[monthKey]) {
          yNode.months[monthKey] = { monthKey, name: mName, num: mIdx, count: 0 }
        }
        const mNode = yNode.months[monthKey]
        if (mNode) {
          mNode.count++
        }
      }
    }

    // Sort years descending, and months by calendar order (Jan-Dec)
    return Object.values(tree)
      .sort((a, b) => b.year.localeCompare(a.year))
      .map(yGroup => ({
        year: yGroup.year,
        count: yGroup.count,
        months: Object.values(yGroup.months)
          .sort((a, b) => a.num - b.num)
          .map(({ monthKey, name, count }) => ({ monthKey, name, count }))
      }))
  })

  // --- Result ---
  const matchingEpisodes = computed(() => {
    const query = searchQuery.value.toLowerCase().trim()
    const [minDur, maxDur] = durationRange.value
    return episodes.value.filter(ep => {
      const dateVal = ep.parsedSnippet?.date ?? ep.pubDate
      const epDate = parseSermonDate(dateVal)
      const epDateValid = epDate !== null

      const matchesQuery = query
        ? ep.title.toLowerCase().includes(query) ||
          ep.pubDate?.toLowerCase().includes(query) ||
          ep.parsedSnippet?.date?.toLowerCase().includes(query) ||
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

      // Date filtering:
      let matchesDate = true
      if (selectedYears.value.length > 0 || selectedMonths.value.length > 0) {
        if (!epDateValid) {
          matchesDate = false
        } else {
          const yr = String(epDate.getFullYear())
          const mNum = String(epDate.getMonth() + 1).padStart(2, '0')
          const mKey = `${yr}-${mNum}`
          matchesDate = selectedYears.value.includes(yr) || selectedMonths.value.includes(mKey)
        }
      }

      const mins = episodeMinutes(ep)
      const matchesDuration = !durationActive.value || mins === null || (mins >= minDur && mins <= maxDur)
      
      return matchesQuery && matchesSpeaker && matchesSeries && matchesBooks && matchesDate && matchesDuration
    })
  })

  const clearFilters = () => {
    searchQuery.value = ''
    selectedSpeakers.value = []
    selectedSeries.value = []
    selectedBooks.value = []
    selectedYears.value = []
    selectedMonths.value = []
    resetDuration()
  }

  return {
    searchQuery, selectedSpeakers, selectedSeries, selectedBooks, selectedYears, selectedMonths,
    durationRange, durationBounds, hasDurationRange, durationActive, resetDuration,
    activeFilterCount, distinctSpeakers, distinctSeries, distinctBooks, distinctDateTree,
    matchingEpisodes, clearFilters,
  }
}