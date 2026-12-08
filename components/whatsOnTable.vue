<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useEvents, formatDay, formatTime } from '~/composables/useEvents' // adjust path

const props = withDefaults(defineProps<{ weeks?: number; moreWeeks?: number }>(), {
    weeks: 4,
    moreWeeks: 12,
})

const { now, within } = useEvents()

const expanded = ref(false)
const short = computed(() => within(props.weeks * 7))
const long = computed(() => within(props.moreWeeks * 7))
const shown = computed(() => (expanded.value ? long.value : short.value))
const hasMore = computed(() => long.value.length > short.value.length)

const CALENDAR_FEEDS: Record<string, string> = {
    'first-steps': 'First Steps',
    'discoverers': 'Discoverers',
    'coffee-morning': 'Coffee Morning',
}

// Same value on server and client, so no hydration mismatch
const host = useRequestURL().host || 'enonbaptistchatham.org.uk'

interface CalendarOption {
    label: string
    url: string
    hint?: string
}

// Add more options here later (e.g. "This session only") and they appear in the dropdown
const getCalendarOptions = (title: string): CalendarOption[] => {
    const lowerTitle = title.toLowerCase()
    const match = Object.entries(CALENDAR_FEEDS).find(([, keyword]) =>
        lowerTitle.includes(keyword.toLowerCase())
    )
    if (!match) return []
    const slug = match[0]
    const webcal = `webcal://${host}/calendar/${slug}.ics`
    return [
        {
            label: 'All sessions – Apple / Outlook',
            url: webcal,
            hint: 'Subscribes and keeps the calendar up to date',
        },
        {
            label: 'All sessions – Google Calendar',
            url: `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcal)}`,
            hint: 'Subscribes in Google Calendar and keeps it up to date',
        },
        {
            label: 'All sessions – download (.ics)',
            url: `https://${host}/calendar/${slug}.ics`,
            hint: 'One-off download, does not update automatically',
        },
    ]
}

const rows = computed(() =>
    shown.value.map((e) => ({ ...e, calendarOptions: getCalendarOptions(e.title) }))
)

// Only one dropdown open at a time
const openKey = ref<string | null>(null)
const toggle = (key: string) => {
    openKey.value = openKey.value === key ? null : key
}
const close = () => {
    openKey.value = null
}
const onKeydown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape') close()
}

onMounted(() => {
    document.addEventListener('click', close)
    document.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
    document.removeEventListener('click', close)
    document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
    <div class="whats-on">
        <div class="table-wrap">
            <table class="events">
                <caption class="visually-hidden">Upcoming events at Enon Baptist Church</caption>
                <thead>
                    <tr>
                        <th scope="col">Date</th>
                        <th scope="col">Time</th>
                        <th scope="col">What's on</th>
                        <th scope="col">Calendar</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="e in rows" :key="e.key" :class="{ today: e.date === now.date }">
                        <td class="col-date">{{ formatDay(e.date, now.date) }}</td>
                        <td class="col-time">
                            {{ formatTime(e.time) }}<template v-if="e.end"> – {{ formatTime(e.end) }}</template>
                        </td>
                        <td class="col-what">
                            <NuxtLink v-if="e.href" :to="e.href">{{ e.title }}</NuxtLink>
                            <span v-else>{{ e.title }}</span>
                            <span v-if="e.audience" class="audience">{{ e.audience }}</span>
                            <span v-if="e.detail" class="detail">{{ e.detail }}</span>
                        </td>
                        <td class="col-calendar">
                            <div v-if="e.calendarOptions.length" class="calendar-menu">
                                <button
                                    type="button"
                                    class="calendar-toggle"
                                    aria-haspopup="true"
                                    :aria-expanded="openKey === e.key"
                                    :aria-label="`Add ${e.title} to your calendar`"
                                    @click.stop="toggle(e.key)"
                                >
                                    Add to calendar
                                </button>
                                <ul v-if="openKey === e.key" class="calendar-list">
                                    <li v-for="o in e.calendarOptions" :key="o.url">
                                        <a :href="o.url" :title="o.hint" @click="close">{{ o.label }}</a>
                                    </li>
                                </ul>
                            </div>
                        </td>
                    </tr>
                    <tr v-if="!rows.length">
                        <td class="empty" colspan="4">Nothing coming up just now. Please check back soon.</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <button v-if="hasMore" type="button" class="more" :aria-expanded="expanded" @click="expanded = !expanded">
            {{ expanded ? 'Show fewer' : 'See more' }}
        </button>
    </div>
</template>

<style scoped>
.whats-on {
    --accent: var(--accent-colour, #1a4a6e);
    --muted: #6b6b6b;
    --rule: #ddd5cb;
    /* Lets the layout respond to this component's width, not the viewport's */
    container-type: inline-size;
}

.visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
}

/* No overflow clipping here, otherwise the dropdown menu would be cut off */
.table-wrap {
    border-radius: 1rem;
    background: #fff;
    box-shadow: 0 2px 10px rgb(0 0 0 / 0.08);
}

.events {
    width: 100%;
    border-collapse: collapse;
}

.events th,
.events td {
    padding: 0.8rem 1.25rem;
    text-align: left;
    vertical-align: top;
}

.events thead th {
    color: var(--muted);
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.03em;
    text-transform: uppercase;
}

.events tbody tr {
    border-top: 1px solid var(--rule);
}

.col-date {
    font-weight: 600;
    white-space: nowrap;
}

.col-time,
.col-calendar {
    white-space: nowrap;
}

.today .col-date {
    color: var(--accent);
}

.col-what a {
    text-decoration: none;
    color: inherit;
}

.audience {
    display: inline-block;
    margin-left: 0.5rem;
    padding: 0.1rem 0.6rem;
    border-radius: 999px;
    background: rgb(26 74 110 / 0.1);
    color: var(--accent);
    font-size: 0.8rem;
    font-weight: 600;
    white-space: nowrap; /* wrap the whole pill, never break inside it */
}

.detail {
    margin-left: 0.5rem;
    color: var(--muted);
    font-size: 0.9rem;
}

/* Calendar dropdown */
.calendar-menu {
    position: relative;
    display: inline-block;
}

.calendar-toggle {
    padding: 0.1rem 0.6rem;
    border: 1px solid var(--accent);
    border-radius: 999px;
    background: transparent;
    color: var(--accent);
    font: inherit;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.15s ease, color 0.15s ease;
}

.calendar-toggle::after {
    content: ' ▾';
}

.calendar-toggle:hover,
.calendar-toggle:focus-visible,
.calendar-toggle[aria-expanded='true'] {
    background: var(--accent);
    color: #fff;
}

.calendar-list {
    position: absolute;
    top: 100%;
    right: 0;
    z-index: 10;
    min-width: 10rem;
    margin: 0.35rem 0 0;
    padding: 0.35rem;
    list-style: none;
    background: #fff;
    border-radius: 0.75rem;
    box-shadow: 0 4px 16px rgb(0 0 0 / 0.15);
}

.calendar-list a {
    display: block;
    padding: 0.45rem 0.75rem;
    border-radius: 0.5rem;
    color: inherit;
    font-size: 0.9rem;
    text-decoration: none;
}

.calendar-list a:hover,
.calendar-list a:focus-visible {
    background: rgb(26 74 110 / 0.1);
    color: var(--accent);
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

/* Compact layout whenever the component itself is narrow (not just small screens) */
@container (max-width: 40rem) {
    .events thead {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
    }

    .events,
    .events tbody {
        display: block;
    }

    .events tbody tr {
        display: grid;
        grid-template-columns: 1fr auto;
        grid-template-areas:
            'date time'
            'what sub';
        gap: 0.15rem 1rem;
        padding: 0.8rem 1.25rem;
    }

    .events td {
        padding: 0;
    }

    .col-date {
        grid-area: date;
    }

    .col-time {
        grid-area: time;
        justify-self: end;
        color: var(--muted);
    }

    .col-what {
        grid-area: what;
    }

    /* Bottom-right corner, lined up with the last line of the event */
    .col-calendar {
        grid-area: sub;
        align-self: end;
        justify-self: end;
    }

    /* No calendar dropdown: drop the cell and let the event use the full width */
    .col-calendar:empty {
        display: none;
    }

    .events tbody tr:not(:has(.calendar-menu)) .col-what {
        grid-column: 1 / -1;
    }

    .col-what > a,
    .col-what > span:first-child {
        display: block;
    }

    .audience {
        margin-left: 0;
        margin-right: 0.4rem;
        margin-top: 0.4rem;
    }

    .detail {
        display: block;
        margin-left: 0;
        margin-top: 0.25rem;
    }

    /* Empty-state message spans the full row */
    .events tbody tr:has(.empty) {
        display: block;
    }
}
</style>