<script setup lang="ts">
import { ref, computed } from 'vue'
import { useEvents, formatDay, formatTime } from '~/composables/useEvents' // adjust path
import { eventCardsData } from '~/data/whats-on' // adjust path

const props = withDefaults(defineProps<{ weeks?: number; moreWeeks?: number }>(), {
    weeks: 4,
    moreWeeks: 12,
})

const { now, within } = useEvents()

// Images come from the weekly events data, matched to calendar events by link or title
const cleanPath = (p: string) => p.replace(/\\/g, '/') // tolerate Windows-style backslashes
const normUrl = (u?: string) => (u ? cleanPath(u).toLowerCase().replace(/\/+$/, '') : '')

interface EventImage {
    src: string
    alt: string
    portrait?: boolean
}

const imageByUrl = new Map<string, EventImage>()
const imageByTitle = new Map<string, EventImage>()

for (const card of eventCardsData) {
    if (!card.image) continue
    const img: EventImage = { src: cleanPath(card.image), alt: card.imageAlt ?? '' }
    if (card.url) imageByUrl.set(normUrl(card.url), img)
    imageByTitle.set(card.title.trim().toLowerCase(), img)
}

// Used for any event with one of these words in its title, if it has no image of its own
const christmasImage: EventImage = {
    src: '/images/christmas-pic-320.webp',
    alt: '',
    portrait: true,
}
const christmasPattern = /christmas|carol|nativity/i

function imageFor(e: { href?: string; title: string; image?: string; imageAlt?: string }): EventImage | undefined {
    if (e.image) return { src: cleanPath(e.image), alt: e.imageAlt ?? '' }
    const matched = imageByUrl.get(normUrl(e.href)) ?? imageByTitle.get(e.title.trim().toLowerCase())
    if (matched) return matched
    return christmasPattern.test(e.title) ? christmasImage : undefined
}

const expanded = ref(false)
const short = computed(() => within(props.weeks * 7))
const long = computed(() => within(props.moreWeeks * 7))
const shown = computed(() => (expanded.value ? long.value : short.value))
const hasMore = computed(() => long.value.length > short.value.length)

function parseIsoDay(isoDate: string): number {
    const [y, m, d] = isoDate.split('-').map(Number)
    return Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1)
}

function formatMonthLabel(isoDate: string): string {
    const date = new Date(parseIsoDay(isoDate))
    return date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })
}

// One heading per date, with month banners when the month changes
const days = computed(() => {
    const groups = new Map<(typeof shown.value)[number]['date'], typeof shown.value>()
    for (const e of shown.value) {
        const list = groups.get(e.date)
        if (list) list.push(e)
        else groups.set(e.date, [e])
    }

    const entries = [...groups.entries()]
    return entries.map(([date, events], idx) => {
        const prevDate = idx > 0 ? entries[idx - 1]?.[0] : undefined
        const prevMonth = prevDate ? prevDate.slice(0, 7) : undefined
        const currentMonth = date.slice(0, 7)
        const showMonth = idx === 0 ? false : prevMonth !== currentMonth

        return {
            date,
            isFirst: idx === 0,
            showMonth,
            monthLabel: formatMonthLabel(date),
            events: events.map((e) => ({ ...e, img: imageFor(e) })),
        }
    })
})
</script>

<template>
    <div class="whats-on">
        <template v-for="day in days" :key="day.date">
            <div v-if="day.showMonth" class="month-divider" aria-hidden="true">
                <span>{{ day.monthLabel }}</span>
            </div>

            <div v-if="!day.isFirst" class="day-gap" aria-hidden="true">
                <span class="day-gap__line" />
            </div>

            <section class="day" :class="{ today: day.date === now.date }">
                <div class="day-header">
                    <span class="day-marker" aria-hidden="true" />
                    <h3 class="day-title">{{ formatDay(day.date, now.date) }}</h3>
                </div>

                <ul class="cards">
                    <li v-for="e in day.events" :key="e.key" class="card" :class="{ 'card--cancelled': e.cancelled }">
                        <div v-if="e.img" class="photo" :class="{ 'photo--portrait': e.img.portrait }">
                            <img :src="e.img.src" :alt="e.img.alt" loading="lazy" />
                        </div>

                        <div class="body">
                            <span v-if="e.cancelled" class="cancelled-badge">Cancelled</span>
                            <span class="time">
                                {{ formatTime(e.time) }}<template v-if="e.end"> – {{ formatTime(e.end) }}</template>
                            </span>
                            <NuxtLink v-if="e.href" :to="e.href" class="title">{{ e.title }}</NuxtLink>
                            <span v-else class="title">{{ e.title }}</span>
                            <span v-if="e.audience && !e.cancelled" class="audience">{{ e.audience }}</span>
                            <span v-if="e.detail && !e.cancelled" class="detail">{{ e.detail }}</span>
                        </div>
                    </li>
                </ul>
            </section>
        </template>

        <p v-if="!days.length" class="empty">Nothing coming up just now. Please check back soon.</p>

        <button v-if="hasMore" type="button" class="more" :aria-expanded="expanded" @click="expanded = !expanded">
            {{ expanded ? 'Show fewer' : 'See more' }}
        </button>
    </div>
</template>

<style scoped>
.whats-on {
    --accent: var(--accent-colour, #1a4a6e);
    --time: #1d6fa5;
    --muted: #6b6b6b;
    --rule: #e3e0dc;
    --track: #d6d1ca;
    --surface: #ffffff;
    --cancelled: #b3261e;
}

.month-divider {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin: 1rem 0 0.25rem;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
}

.month-divider::before,
.month-divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--rule);
}

.day-gap {
    display: flex;
    align-items: center;
    margin: 0.05rem 0 0.05rem 0.24rem;
}

.day-gap__line {
    width: 2px;
    height: 0.9rem;
    border-left: 2px dotted var(--track);
}

.day-header {
    position: sticky;
    top: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.3rem 0;
    margin-bottom: 0.35rem;
    background: var(--body-bg-color, #fff);
}

.day-marker {
    flex: 0 0 0.6rem;
    width: 0.6rem;
    height: 0.6rem;
    border-radius: 50%;
    border: 2px solid var(--muted);
    background: var(--surface);
}

.today .day-marker {
    border-color: var(--accent);
    background: var(--accent);
}

.day-title {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
}

.today .day-title {
    color: var(--accent);
}

/* 0.3rem (half of 0.6rem marker) - 1px (half of 2px border) = 0.24rem + 1px */
.cards {
    display: grid;
    gap: 0.75rem;
    margin: 0 0 0 calc(0.3rem - 1px);
    padding: 0 0 0 calc(0.55rem + 0.3rem + 1px);
    border-left: 2px solid var(--track);
    list-style: none;
}

.today .cards {
    border-left-color: color-mix(in srgb, var(--accent) 35%, transparent);
}

.card {
    display: flex;
    min-height: 50px;
    width: 100%;
    aspect-ratio: initial;

    overflow: hidden; /* clips the photo to the rounded corners */
    border: 1px solid var(--rule);
    border-radius: 0.6rem;
    background: #fff;
}

.card:has(.photo--portrait) {
    min-height: 80px;
}

/* Photo runs flush to the top, left and bottom edges */
.photo {
    position: relative;
    flex: 0 0 120px;
}

.photo img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.photo--portrait img {
    object-position: center 60%;
}

.body {
    display: flex;
    min-width: 0;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    padding: 0.25rem 1rem;
}

.time {
    color: var(--time);
    font-size: clamp(0.8rem, 2vw, 0.85rem);
    font-weight: 700;
}

.title {
    color: #14142b;
    font-size: clamp(0.85rem, 2vw, 0.9rem);
    font-weight: 700;
    line-height: 1.3;
    text-decoration: none;
}

a.title:hover,
a.title:focus-visible {
    text-decoration: underline;
}

.audience {
    margin-top: 0.4rem;
    padding: 0.1rem 0.5rem;
    border-radius: 0.35rem;
    background: var(--accent);
    color: #fff;
    font-size: 0.85rem;
}

.detail {
    margin-top: 0.3rem;
    color: var(--muted);
    font-size: 0.9rem;
}

/* Cancelled events: red badge, crossed-out time and title, muted photo */
.cancelled-badge {
    margin-bottom: 0.15rem;
    padding: 0.05rem 0.45rem;
    border-radius: 0.3rem;
    background: var(--cancelled);
    color: #fff;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
}

.card--cancelled .time,
.card--cancelled .title {
    color: var(--muted);
    text-decoration: line-through;
}

.card--cancelled a.title:hover,
.card--cancelled a.title:focus-visible {
    text-decoration: line-through;
}

.card--cancelled .photo img {
    filter: grayscale(1);
    opacity: 0.55;
}

.empty {
    color: var(--muted);
}

.more {
    display: block;
    margin: 1rem auto 0;
    padding: 0.5rem 1.5rem;
    border: 1px solid var(--accent);
    border-radius: 999px;
    background: transparent;
    color: var(--accent);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
}

.more:hover,
.more:focus-visible {
    background: var(--accent);
    color: #fff;
}

@media (max-width: 30rem) {
    .photo {
        flex-basis: 88px;
    }

    .body {
        padding: 0.6rem 0.9rem;
    }
}
</style>