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
    .slice(0, props.max)
})
</script>

<template>
  <section v-if="items.length" class="next-events" aria-label="Coming up at Enon">
    <div class="next-bar">
      <ul class="next-list">
        <li v-for="e in items" :key="e.key" :data-category="e.category" :class="{ 'is-cancelled': e.cancelled }">
          <NuxtLink class="next-item" :to="e.href ?? '/whats-on/'">
            <span class="next-when">
              <span v-if="e.cancelled" class="next-cancelled next-cancelled--inline">Cancelled</span>
              <span class="next-date">{{ formatDay(e.date, now.date) }}<template v-if="!e.cancelled"> · {{ formatTime(e.time) }}</template></span>
            </span>
            <span class="next-title">
              {{ e.title }}
              <span v-if="(e.audience || e.detail) && !e.cancelled" class="next-audience">{{ e.audience || e.detail }}</span>
            </span>
            <span v-if="e.cancelled" class="next-cancelled next-cancelled--below">Cancelled</span>
          </NuxtLink>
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
  container-type: inline-size;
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
.is-cancelled .next-item:focus-visible {
  background-color: #fff;
}

.next-list li + li .next-item {
  border-left: 1px solid rgb(255 255 255 / 0.2);
}

.next-item {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.1rem;
  padding: 0.45rem clamp(0.3rem, 1.6cqi, 0.8rem);
  color: #fff;
  text-decoration: none;
  background: rgb(var(--tint) / 0.25);
  box-shadow: inset 0 -2px 0 rgb(var(--tint) / var(--stripe));
}

.next-item:hover,
.next-item:focus-visible {
  background: rgb(var(--tint) / 0.52);
}

.next-when,
.next-title,
.next-audience {
  overflow: hidden;
  text-overflow: wrap;
}

.next-when {
  font-size: clamp(0.62rem, 0.3rem + 1.2cqi, 0.8rem);
  line-height: 1.25;
  opacity: 0.85;
}

.next-title {
  font-size: clamp(0.65rem, 0.4rem + 1.4cqi, 0.9rem);
  font-weight: 700;
  line-height: 1.2;
}

/* Nested inside .next-title, so reset the weight it would otherwise inherit */
.next-audience {
  font-size: clamp(0.62rem, 0.28rem + 1.1cqi, 0.76rem);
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

.is-cancelled .next-date,
.is-cancelled .next-title {
  text-decoration: line-through;
  text-decoration-thickness: clamp(1px, 0.5cqi, 3px);
  text-decoration-color: #111111;
  font-weight: 200;
}

.is-cancelled .next-date {
  opacity: 0.75;
}

.is-cancelled .next-title,
.is-cancelled .next-audience {
  opacity: 0.8;
}

/*
  Narrow bars (roughly under 512px wide, where each segment is under 9rem):
  "Cancelled" + the day no longer fit on one line, so the pill moves underneath
  the title instead. This makes cancelled segments one line taller on mobile.
*/
@container (max-width: 32rem) {
  .next-cancelled--inline {
    display: none;
  }

  .next-cancelled--below {
    display: inline-block;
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