<script setup lang="ts">
import { computed } from 'vue'
import { useEvents, formatDay, formatTime } from '~/composables/useEvents' // adjust path

// Place inside a `position: relative` wrapper that holds the picture.
const props = withDefaults(defineProps<{ max?: number }>(), { max: 12 })

const { now, upcoming } = useEvents()

const items = computed(() => {
  const start = new Date(`${now.value.date}T${now.value.time ?? '00:00'}`)
  const end = new Date(start.getTime() + 7 * 24 * 60 * 60 * 1000)

  return upcoming.value
    .filter((e) => {
      const eventDate = new Date(`${e.date}T${e.time ?? '00:00'}`)
      return eventDate >= start && eventDate <= end
    })
})

// Events that run in the same slot and are shown as one segment in the bar.
// Only these titles are merged, and only when the date and time match exactly.
const MERGE_TITLES = ['sunday club', 'ypf']
const isMergeable = (title: string) => MERGE_TITLES.some((m) => title.trim().toLowerCase().startsWith(m))

// Stops "Ages 4–15" breaking after the dash: it wraps as "Ages" / "4–15" instead of "Ages 4–" / "15".
// (U+2060 is an invisible word joiner placed between the dash and the number.)
const keepRange = (s: string) => s.replace(/([–-])(?=\d)/g, '$1\u2060')

interface BarItem {
  key: string
  date: string
  time: string
  href?: string
  category: string
  audience?: string
  names: { title: string; cancelled: boolean; href?: string; audience?: string }[]
  cancelled: boolean // every event in the segment is cancelled
  partial: boolean // some, but not all, are cancelled
}

const bar = computed<BarItem[]>(() => {
  const out: BarItem[] = []
  const slots = new Map<string, BarItem>()

  for (const e of items.value) {
    const name = { title: e.title, cancelled: !!e.cancelled, href: e.href, audience: e.audience || e.detail }

    if (isMergeable(e.title)) {
      const slot = `${e.date}|${e.time}`
      const existing = slots.get(slot)
      if (existing) {
        existing.names.push(name)
        if (existing.category === 'other') existing.category = e.category
        continue
      }
      const item: BarItem = {
        key: e.key,
        date: e.date,
        time: e.time,
        href: e.href,
        category: e.category,
        audience: e.audience || e.detail,
        names: [name],
        cancelled: false,
        partial: false,
      }
      slots.set(slot, item)
      out.push(item)
      continue
    }

    out.push({
      key: e.key,
      date: e.date,
      time: e.time,
      href: e.href,
      category: e.category,
      audience: e.audience || e.detail,
      names: [name],
      cancelled: false,
      partial: false,
    })
  }

  for (const item of out) {
    const count = item.names.filter((n) => n.cancelled).length
    item.cancelled = count === item.names.length
    item.partial = count > 0 && !item.cancelled
    // The audience tag (e.g. "Ages 4–15") only describes Sunday Club, so drop it once merged
    if (item.names.length > 1) item.audience = undefined
  }

  return out.slice(0, props.max)
})

// In a merged segment, names that have their own page get their own link
const hasNameLinks = (b: BarItem) => b.names.length > 1 && b.names.some((n) => n.href)

// Spoken name for the whole-segment link, e.g. "Sunday Club and YPF, Tomorrow at 9:45am"
const linkLabel = (b: BarItem) =>
  `${b.names.map((n) => n.title).join(' and ')}, ${formatDay(b.date, now.value.date)}` +
  (b.cancelled ? ', cancelled' : ` at ${formatTime(b.time)}`)
</script>

<template>
  <section v-if="bar.length" class="next-events" aria-label="Coming up at Enon">
    <div class="next-bar">
      <ul class="next-list">
        <li v-for="b in bar" :key="b.key" :data-category="b.category" :class="{ 'is-cancelled': b.cancelled, 'is-partial': b.partial, 'is-merged': b.names.length > 1 }">
          <div class="next-item">
            <!-- Whole-segment link. A single event goes to its own page. A merged segment (Sunday Club + YPF)
                 goes to What's On, because it belongs to neither event: each name links to its own page via
                 its cell, which sits on top of this link (see .next-cell). -->
            <NuxtLink
              class="next-stretch"
              :to="(b.names.length === 1 && b.href) || '/whats-on/'"
              :aria-label="linkLabel(b)"
              :aria-hidden="hasNameLinks(b) ? 'true' : undefined"
              :tabindex="hasNameLinks(b) ? -1 : undefined"
            />
            <span class="next-when">
              <span v-if="b.cancelled && b.names.length === 1" class="next-cancelled next-cancelled--inline">Cancelled</span>
              <span v-if="b.cancelled" class="next-cancelled next-cancelled--tag">Cancelled</span>
              <span class="next-date">{{ formatDay(b.date, now.date) }}<template v-if="!b.cancelled || b.names.length > 1"> · {{ formatTime(b.time) }}</template></span>
            </span>
            <span v-if="b.names.length === 1" class="next-title">
              <span class="next-name">{{ b.names[0]?.title }}</span>&nbsp;
              <span v-if="b.cancelled" class="next-cancelled next-cancelled--tag">Cancelled</span>
              <br v-if="b.audience && !b.cancelled" class="next-audience" />
              <span v-if="b.audience && !b.cancelled" class="next-audience">{{ keepRange(b.audience) }}</span>
            </span>

            <!-- Merged events (Sunday Club + YPF): a mini table, one cell per event -->
            <span v-else class="next-cells">
              <template v-for="(n, i) in b.names" :key="i">
                <NuxtLink v-if="n.href" :to="n.href" class="next-cell">
                  <span class="next-name" :class="{ 'is-struck': b.partial && n.cancelled }">{{ n.title }}</span>
                  <span v-if="b.partial && n.cancelled" class="next-cancelled next-cancelled--tag">Cancelled</span>
                  <span v-if="n.audience && !n.cancelled" class="next-audience">{{ keepRange(n.audience) }}</span>
                </NuxtLink>
                <span v-else class="next-cell">
                  <span class="next-name" :class="{ 'is-struck': b.partial && n.cancelled }">{{ n.title }}</span>
                  <span v-if="b.partial && n.cancelled" class="next-cancelled next-cancelled--tag">Cancelled</span>
                  <span v-if="n.audience && !n.cancelled" class="next-audience">{{ keepRange(n.audience) }}</span>
                </span>
              </template>
            </span>
            <span v-if="b.cancelled" class="next-cancelled next-cancelled--below">Cancelled</span>
          </div>
        </li>
      </ul>

      <NuxtLink class="next-more" to="/whats-on/">
        <span class="next-more-label">See more</span>
        <span class="next-more-sub">of what's on <span aria-hidden="true">→</span></span>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
/*
- Default (>= 425px, < 1024px): One bar across the top of the picture. Each event
  is a segment, with a fixed-width "See more" tile at the end of the bar.
- Columns are at least 9rem but never wider than a third of the grid, so at
  least 3 segments always fit and nothing needs to scroll. Extra segments wrap
  onto a zero-height row and are clipped. Text and padding shrink with the
  bar's width (cqi units).
- < 425px: the tile becomes a small tab under the bar.
- >= 1024px: bar sits bottom right of the picture, beside the title.
*/
.next-events {
  position: absolute;
  inset: 0 0 auto;
  z-index: 2;
  container: bar / inline-size;
  padding: 0 0 3rem;
  background: linear-gradient(to bottom, rgb(0 0 0 / 0.45), transparent);
  color: #fff;
  pointer-events: none;
}

/* Background lives on the bar so the tile shares it with the list */
.next-bar {
  display: flex;
  align-items: stretch;
  overflow: hidden;
  background: rgb(0 0 0 / 0.25);
  backdrop-filter: blur(0px);
  pointer-events: auto;
}

.next-list {
  --cq: 1cqi; /* the bar's 1%, frozen here so text inside the tile containers still scales with the bar */
  flex: 1;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(9rem, 33.333%), 1fr));
  grid-template-rows: auto;     /* first row sizes to its segments */
  grid-auto-rows: 0;            /* overflow rows collapse */
  margin: 0;
  padding: 0;
  overflow: hidden;
  list-style: none;
}

.next-list li {
  container: tile / inline-size; /* partly cancelled tiles lay out by their own width */
  display: flex;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  --tint: 0 0 0;
  --stripe: 0.12;
}

/* Only two groups get a colour, both soft pastels */
.next-list li[data-category='service'] { --tint: 170 200 230; --stripe: 0.4; }
.next-list li[data-category='kids']    { --tint: 240 205 170; --stripe: 0.4; }

/* Cancelled events go grey with a soft red underline, whatever their category (must come after the rules above) */
.next-list li.is-cancelled { --tint: 150 150 150; --stripe: 0.4; }

.is-cancelled .next-item {
  /* white card with dark text, so the strike-through shows up clearly */
  background-color: rgb(255 255 255 / 0.9);
  color: #222;
  /* faint diagonal hatching so a cancelled segment reads as "off" at a glance */
  background-image: repeating-linear-gradient(
    135deg,
    rgb(0 0 0 / 0.04) 0 5px,
    transparent 5px 10px
  );
  box-shadow: inset 0 -2px 0 rgb(214 69 58 / 0.9);
}

.is-cancelled .next-item:hover,
.is-cancelled .next-item:focus-within {
  background-color: #fff;
}

.next-list li + li .next-item {
  border-left: 1px solid rgb(255 255 255 / 0.2);
}

.next-item {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.1rem;
  padding: 0.45rem clamp(0.3rem, var(--cq) * 1.6, 0.8rem);
  color: #fff;
  text-decoration: none;
  background: rgb(var(--tint) / 0.25);
  box-shadow: inset 0 -2px 0 rgb(var(--tint) / var(--stripe));
}

.next-item:hover,
.next-item:focus-within {
  background: rgb(var(--tint) / 0.52);
}

/* Invisible link covering the whole segment, so the full tile stays clickable */
.next-stretch {
  position: absolute;
  inset: 0;
}

.next-when,
.next-title,
.next-audience {
  overflow: hidden;
  text-overflow: wrap;
}

.next-when {
  font-size: clamp(0.55rem, 0.3rem + var(--cq) * 1.2, 0.8rem);
  line-height: 1.25;
  opacity: 0.85;
}

.next-title,
.next-cell {
  font-size: clamp(0.55rem, 0.4rem + var(--cq) * 1.4, 0.8rem);
  font-weight: 600;
  line-height: 1.2;
}

/* Nested inside .next-title, so reset the weight it would otherwise inherit */
.next-audience {
  font-size: clamp(0.55rem, 0.28rem + var(--cq) * 1.1, 0.76rem);
  font-weight: 400;
  line-height: 1.25;
  opacity: 0.85;
}

/*
  Cancelled: the pill sits on the same line as the date (time is dropped), so a
  cancelled segment is never taller than its neighbours. The line is kept to one
  row and clipped rather than wrapped, which would grow the bar.
*/
.is-cancelled .next-when {
  white-space: nowrap;
}

/* inline-block so the strike-through on the date doesn't run through the pill */
.next-cancelled {
  position: relative;
  display: inline-block;
  margin-right: 0.4em;
  padding: 0 0.45em;
  border-radius: 999px;
  background: rgb(214 69 58 / 0.92);
  color: #fff;
  font-size: 0.78em;
  font-weight: 700;
  letter-spacing: 0.07em;
  line-height: 1.25;
  text-transform: uppercase;
}

/* Second copy of the pill, shown under the title on narrow bars (see @container below) */
.next-cancelled--below {
  display: none;
  align-self: flex-start;
  margin: 0.15rem 0 0;
  font-size: 0.62rem;
  line-height: 1.3;
}

/* .next-name is listed too: merged cells aren't inside .next-title, so a strike there wouldn't reach them */
.is-cancelled .next-date,
.is-cancelled .next-title,
.is-cancelled .next-name {
  text-decoration: line-through;
  text-decoration-thickness: 3px;
  text-decoration-color: #111111;
  font-weight: 200;
}

.is-cancelled .next-date {
  opacity: 0.75;
}

.is-cancelled .next-title,
.is-cancelled .next-cell,
.is-cancelled .next-audience {
  opacity: 0.8;
}

/*
  Both merged events cancelled (Sunday Club + YPF): keep the date and time, unstruck,
  show both names struck through, and put a single "Cancelled" pill at the bottom,
  beneath both. (A single cancelled event keeps its inline pill.)
*/
.is-merged.is-cancelled .next-when {
  white-space: normal;
}

.is-merged.is-cancelled .next-date {
  text-decoration: none;
  font-weight: 400;
  opacity: 0.85;
}

.is-merged .next-cancelled--below {
  display: inline-block;
  align-self: center;
  margin-right: 0; /* the pill's usual right margin would pull it off-centre */
}

/*
  Merged segments (Sunday Club + YPF): a mini table. One row of equal cells with a
  thin divider between them. A cell with its own page is a link that sits above the
  whole-segment link; a cell without one lets clicks fall through to it.
*/
.next-cells {
  display: flex;
  align-items: stretch;
}

.next-cell {
  flex: 1 1 0;
  min-width: 0;
  color: inherit;
  text-decoration: none;
}

a.next-cell {
  position: relative;
  z-index: 1;
}

/* Each cell's audience (e.g. "Ages 4–15") sits under its name and wraps within the cell */
.next-cell .next-audience {
  display: block;
  margin-top: 0.1rem;
}

.next-cell + .next-cell {
  margin-left: 0.5rem;
  padding-left: 0.5rem;
  border-left: 1px solid rgb(255 255 255 / 0.3);
}

.is-cancelled .next-cell + .next-cell {
  border-left-color: rgb(0 0 0 / 0.2);
}

.next-list li:not(.is-cancelled) a.next-cell:hover .next-name:not(.is-struck),
a.next-cell:focus-visible .next-name {
  text-decoration: underline;
}

/*
  Only one of the merged events is cancelled: strike that name and tag it. The tile
  keeps its normal dark background here, so the strike is light (the dark strike
  used on fully cancelled white tiles would be lost against it).
*/
.next-name.is-struck {
  text-decoration: line-through;
  text-decoration-thickness: 2px;
  text-decoration-color: rgb(255 190 182 / 0.95);
  opacity: 0.75;
}

.next-cancelled--tag {
  margin: 0 0 0 0.35em;
  font-size: 0.66em;
  letter-spacing: 0.04em;
  vertical-align: middle;
}

/*
  One of the two merged events is cancelled. Each cell decides for itself where the
  pill goes: beside the name if the cell is wide enough, otherwise wrapped onto the
  next line. (Whether the two cells share a row is decided per tile, further down.)
*/
.is-partial .next-cell {
  min-width: min-content; /* a cell never shrinks below its widest item, so the pill is never cut off; the other cell gives up the space instead */
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: 0.35em;
  row-gap: 0.1rem;
}

.is-partial .next-cell .next-cancelled--tag {
  margin: 0;              /* spacing now comes from column-gap */
  flex: 0 1 auto;
  min-width: 0;
  max-width: 100%;        /* the pill can never be wider than its cell... */
  box-sizing: border-box;
  overflow: hidden;       /* ...so the tile's own clipping never cuts it mid-letter */
  white-space: nowrap;
  text-overflow: ellipsis; /* absolute last resort on a very narrow tile: "CANCE…" */
}

/* Keep the audience (e.g. "Ages 4–15") on its own row */
.is-partial .next-cell .next-audience {
  flex-basis: 100%;
}

/*
  Partly cancelled tiles lay out by the tile's own width, which already reflects the bar
  width and how many events share it (few events = wide tiles).
  - Narrow tile (~9rem, the usual case): cells stack, with a rule between them, and the
    audience is dropped, so the tile stays three lines like its neighbours:
    date / Sunday Club / YPF [CANCELLED].
  - Medium tile (11rem and up): still stacked, but there is room for "Ages 4–15" on the
    same line as the name, so it appears there (no extra line).
  - Wide tile (14rem and up): cells sit side by side with the vertical rule, and the
    audience sits under the name.
*/
.is-partial .next-cells {
  flex-direction: column;
}

.is-partial .next-cell + .next-cell {
  margin-left: 0;
  padding-left: 0;
  border-left: 0;
  margin-top: 0.1rem;
  padding-top: 0.1rem;
  border-top: 1px solid rgb(255 255 255 / 0.3);
}

.is-partial .next-cell .next-audience {
  display: none;
}

@container tile (min-width: 11rem) {
  .is-partial .next-cell .next-audience {
    display: block;
    flex-basis: auto; /* beside the name instead of on its own row */
    margin-top: 0;
  }
}

@container tile (min-width: 14rem) {
  .is-partial .next-cells {
    flex-direction: row;
  }

  .is-partial .next-cell + .next-cell {
    margin-left: 0.5rem;
    padding-left: 0.5rem;
    border-left: 1px solid rgb(255 255 255 / 0.3);
    margin-top: 0;
    padding-top: 0;
    border-top: 0;
  }

  .is-partial .next-cell .next-audience {
    flex-basis: 100%; /* under the name */
    margin-top: 0.1rem;
  }
  .next-cell .next-audience {
    display: block;
  }
  
}

/*
  Narrow bars (roughly under 512px wide, where each segment is under 9rem):
  "Cancelled" + the day no longer fit on one line, so the pill moves underneath
  the title instead. This makes cancelled segments one line taller on mobile.
*/
@container bar (max-width: 20rem) {
  .next-cancelled--inline {
    display: none;
  }

  .next-cancelled--below {
    display: inline-block;
  }

  /* Merged cells are too narrow side by side here, so the table's rows stack */
  .next-cells {
    flex-direction: column;
  }

  .next-cell + .next-cell {
    margin-left: 0;
    padding-left: 0;
    border-left: 0;
    margin-top: 0.15rem;
    padding-top: 0.15rem;
    border-top: 1px solid rgb(255 255 255 / 0.3);
  }

  .is-cancelled .next-cell + .next-cell {
    border-top-color: rgb(0 0 0 / 0.2);
  }

  /*
    Everything in the tile is cancelled, so there's no point in a table here: the
    stacked rows and divider just read as extra strike-through lines. Run the names
    together on one line instead, "Sunday Club | YPF", as a single struck title.
  */
  .is-cancelled .next-cells {
    display: block;
  }

  .is-cancelled .next-cell {
    display: inline;
  }

  .is-cancelled .next-cell + .next-cell {
    margin: 0;
    padding: 0;
    border: 0;
  }

  .is-cancelled .next-cell:not(:last-child)::after {
    content: ' | ';
    text-decoration: line-through;
    text-decoration-thickness: 3px;
    text-decoration-color: #111111;
    font-weight: 200;
  }

  .next-title,
.next-cell {
  font-size: clamp(0.55rem, 0.4rem + var(--cq) * 1.4, 0.65rem);
  font-weight: 700;
  line-height: 1.2;
}
}

/* "See more" tile: same look as a segment, neutral tint, fixed width */
.next-more {
  flex: 0 0 clamp(4.5rem, 14cqi, 7rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.1rem;
  padding: 0.45rem clamp(0.3rem, 1.6cqi, 0.8rem);
  color: #fff;
  text-decoration: none;
  background: rgb(255 255 255 / 0.14);
  border-left: 1px solid rgb(255 255 255 / 0.2);
  box-shadow: inset 0 -2px 0 rgb(255 255 255 / 0.4);
}

.next-more:hover,
.next-more:focus-visible {
  background: rgb(255 255 255 / 0.3);
}

.next-more-label {
  font-size: clamp(0.72rem, 0.4rem + 1.4cqi, 0.85rem);
  font-weight: 700;
  line-height: 1.2;
}

.next-more-sub {
  font-size: clamp(0.62rem, 0.3rem + 1.2cqi, 0.8rem);
  line-height: 1.25;
  opacity: 0.85;
}

/* Very small screens (< 425px): tile becomes a small tab under the bar */
@media (max-width: 424px) {
  /* Bar stops being a flex strip; the list takes over the border/background */
  .next-bar {
    display: block;
    overflow: visible;
    border: 0;
    background: none;
    pointer-events: none;
  }

  .next-list {
    border: 1px solid rgb(255 255 255 / 0.25);
    background: rgb(0 0 0 / 0.25);
    pointer-events: auto;
  }

  .next-more {
    display: block;
    width: fit-content;
    margin: -0.1rem 0 0 auto;
    padding: 0.1rem 0.4rem;
    background: rgb(0 0 0 / 0.65);
    border: 1px solid rgb(255 255 255 / 0.25);
    border-top: none;
    box-shadow: none;
    pointer-events: auto;
  }

  .next-more:hover,
  .next-more:focus-visible {
    background: rgb(0 0 0 / 0.55);
  }

  .next-more-label {
    display: inline;
    font-size: clamp(0.68rem, 0.35rem + 1.3cqi, 0.82rem);
    font-weight: 700;
  }

  .next-more-sub {
    display: none;
  }

  

}
</style>

<style>
/* Lets --cq (see .next-list) hold the bar's 1cqi as a fixed length for everything inside the tiles */
@property --cq {
  syntax: '<length>';
  inherits: true;
  initial-value: 0px;
}
</style>