<script setup lang="ts">
import { ref, computed } from 'vue'
import { useHead } from 'nuxt/app'
import Fuse from 'fuse.js'
import { faqs, type FAQ } from '../data/faqs'

const ALL = 'All'
const OTHER = 'Other'
const categoryOf = (faq: FAQ) => faq.category || OTHER
const filteredFaqs = faqs.filter(faq => faq.verified ?? true)
const query = ref('')
const selected = ref(ALL)

const fuse = new Fuse(filteredFaqs, { keys: ['question', 'answer', 'keywords'], threshold: 0.4 })
const categories = [ALL, ...new Set(filteredFaqs.map(categoryOf))]

const matches = computed(() => {
  const term = query.value.trim()
  return term ? fuse.search(term).map(r => r.item) : filteredFaqs
})

const visible = computed(() =>
  selected.value === ALL
    ? matches.value
    : matches.value.filter(f => categoryOf(f) === selected.value)
)

const grouped = computed(() => {
  const groups: Record<string, FAQ[]> = {}
  for (const faq of visible.value) (groups[categoryOf(faq)] ??= []).push(faq)
  return groups
})

const countFor = (cat: string) =>
  cat === ALL ? matches.value.length : matches.value.filter(f => categoryOf(f) === cat).length

function reset() {
  query.value = ''
  selected.value = ALL
}

useHead({
  title: 'Church FAQs - Enon Baptist Church',
  meta: [
    {
      name: 'description',
      content:
        'Answers to common questions about visiting Enon Baptist Church, Chatham: what to expect, our services, children and youth, and more.'
    }
  ]
})
</script>

<template>
  <div class="faq-page">
    <h1>Church FAQs</h1>

    <input v-model="query" type="search" class="search" placeholder="Search questions" aria-label="Search questions" />

    <div class="faq-layout">
      <div class="filters">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          :class="['filter', { active: selected === cat }]"
          :aria-pressed="selected === cat"
          @click="selected = cat"
        >
          {{ cat }} <span class="count">{{ countFor(cat) }}</span>
        </button>
      </div>

      <div class="results">
        <div v-if="!visible.length" class="empty">
          <p>No questions match your search.</p>
          <button type="button" class="filter" @click="reset">Clear search</button>
        </div>

        <section v-for="(items, cat) in grouped" :key="cat">
          <h2>{{ cat }}</h2>
          <details v-for="faq in items" :key="faq.id">
            <summary>{{ faq.question }}</summary>
            <p>{{ faq.answer }}</p>
          </details>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.faq-page {
  --line: color-mix(in srgb, currentColor 18%, transparent);
  max-width: 44rem;
  margin: 0 auto;
  padding: 2rem 1.25rem;
}

h1 { margin: 0 0 1.5rem; }
h2 { margin: 2.5rem 0 0.5rem; font-size: 1.15rem; }

.search {
  box-sizing: border-box;
  width: 100%;
  padding: 0.75rem 1rem;
  font: inherit;
  color: inherit;
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 0.5rem;
}

/* Mobile: one swipeable row */
.filters {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 4px 4px 0.5rem;
  overflow-x: auto;
}

.filter {
  flex-shrink: 0;
  min-height: 44px;
  padding: 0.35rem 0.9rem;
  font: inherit;
  font-size: 0.9rem;
  color: inherit;
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 999px;
  cursor: pointer;
}

.filter.active {
  background: color-mix(in srgb, currentColor 12%, transparent);
  border-color: currentColor;
}

.count { margin-left: 0.25rem; opacity: 0.65; }

.results { min-width: 0; }
.results section:first-of-type h2 { margin-top: 1rem; }

details { border-bottom: 1px solid var(--line); }

summary {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 0;
  font-weight: 600;
  list-style: none;
  cursor: pointer;
}

summary::-webkit-details-marker { display: none; }
summary::after { content: '+'; }
details[open] summary::after { content: '−'; }

details p {
  margin: 0 0 1.25rem;
  line-height: 1.65;
  white-space: pre-line;
}

.empty { margin-top: 2rem; }

:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

/* Desktop: sticky sidebar */
@media (min-width: 900px) {
  .faq-page { max-width: 64rem; }

  .faq-layout {
    display: grid;
    grid-template-columns: 15rem minmax(0, 1fr);
    gap: 3rem;
    align-items: start;
    margin-top: 1.5rem;
  }

  .filters {
    position: sticky;
    top: 1rem; /* increase if the site header is sticky */
    flex-direction: column;
    margin-top: 0;
    overflow: visible;
  }

  .filter {
    display: flex;
    justify-content: space-between;
    align-items: center;
    text-align: left;
    border-radius: 0.5rem;
  }
}
</style>