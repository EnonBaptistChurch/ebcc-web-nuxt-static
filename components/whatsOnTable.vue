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
}

const imageByUrl = new Map<string, EventImage>()
const imageByTitle = new Map<string, EventImage>()

for (const card of eventCardsData) {
    if (!card.image) continue
    const img = { src: cleanPath(card.image), alt: card.imageAlt ?? '' }
    if (card.url) imageByUrl.set(normUrl(card.url), img)
    imageByTitle.set(card.title.trim().toLowerCase(), img)
}

// Used for any event with one of these words in its title, if it has no image of its own
const christmasImage: EventImage = { src: '/images/christmas-pic-320.webp', alt: '' }
const christmasPattern = /christmas|carol|nativity/i

function imageFor(e: { href?: string; title: string; image?: string; imageAlt?: string }): EventImage | undefined {
    if (e.image) return { src: cleanPath(e.image), alt: e.imageAlt ?? '' }
    return (
        imageByUrl.get(normUrl(e.href)) ??
        imageByTitle.get(e.title.trim().toLowerCase()) ??
        (christmasPattern.test(e.title) ? christmasImage : undefined)
    )
}

const expanded = ref(false)
const short = computed(() => within(props.weeks * 7))
const long = computed(() => within(props.moreWeeks * 7))
const shown = computed(() => (expanded.value ? long.value : short.value))
const hasMore = computed(() => long.value.length > short.value.length)

// One heading per date, with that day's cards underneath
const days = computed(() => {
    const groups = new Map<(typeof shown.value)[number]['date'], typeof shown.value>()
    for (const e of shown.value) {
        const list = groups.get(e.date)
        if (list) list.push(e)
        else groups.set(e.date, [e])
    }
    return [...groups].map(([date, events]) => ({
        date,
        events: events.map((e) => ({ ...e, img: imageFor(e) })),
    }))
})
</script>

<template>
    <div class="whats-on">
        <section v-for="day in days" :key="day.date" class="day" :class="{ today: day.date === now.date }">
            <h3 class="day-title">{{ formatDay(day.date, now.date) }}</h3>

            <ul class="cards">
                <li v-for="e in day.events" :key="e.key" class="card">
                    <div v-if="e.img" class="photo">
                        <img :src="e.img.src" :alt="e.img.alt" loading="lazy" />
                    </div>

                    <div class="body">
                        <span class="time">
                            {{ formatTime(e.time) }}<template v-if="e.end"> – {{ formatTime(e.end) }}</template>
                        </span>
                        <NuxtLink v-if="e.href" :to="e.href" class="title">{{ e.title }}</NuxtLink>
                        <span v-else class="title">{{ e.title }}</span>
                        <span v-if="e.audience" class="audience">{{ e.audience }}</span>
                        <span v-if="e.detail" class="detail">{{ e.detail }}</span>
                    </div>
                </li>
            </ul>
        </section>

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
}

.day + .day {
    margin-top: 0.5rem;
}

.day-title {
    margin: 0 0 0.5rem;
    font-size: 1rem;
    font-weight: 600;
}

.today .day-title {
    color: var(--accent);
}

.cards {
    display: grid;
    gap: 0.75rem;
    margin: 0;
    padding: 0;
    list-style: none;
}

.card {
    display: flex;
    min-height: 80px;
    overflow: hidden; /* clips the photo to the rounded corners */
    border: 1px solid var(--rule);
    border-radius: 0.6rem;
    background: #fff;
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
    font-size: 0.95rem;
    font-weight: 700;
}

.title {
    color: #14142b;
    font-size: 1.15rem;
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