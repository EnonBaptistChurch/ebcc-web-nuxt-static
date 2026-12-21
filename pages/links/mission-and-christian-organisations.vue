<template>
    <div>
        <!-- Missionaries -->
        <header class="section-intro">
        
        <h2 class="title">Missionary and Christian Organisation Links</h2>
        <!-- <p class="subtitle">
            We have links with missionaries and mission organisations serving across the world, taking the gospel to the nations.
        </p> -->
        </header>

        <div class="card-grid mission-grid">
        <article v-for="mission in missionLinks" :key="mission.name" class="card">
            <div class="card-body">
            <a :href="mission.link" target="_blank" rel="noopener" >
              <!-- IMAGE BLOCK -->
              <div class="mission-image">
                  <template v-if="Array.isArray(mission.imgSrc)">
                      <img
                      v-for="(src, i) in mission.imgSrc"
                      :key="i"
                      :src="src"
                      :alt="mission.name"
                      :style="mission.bgColor ? { backgroundColor: mission.bgColor } : {}"
                      />
                  </template>

                  <img
                      v-else-if="mission.imgSrc"
                      :src="mission.imgSrc"
                      :alt="mission.name"
                      :style="mission.bgColor ? { backgroundColor: mission.bgColor } : {}"
                  />
                  </div>

              <h3 class="card-name">
                  
                  {{ mission.name }}
                  
              </h3>

              <p class="card-description">
                  {{ mission.description }}
              </p>

              <div v-if="mission.moreInfoLink">
                  <a
                  class="link"
                  :href="mission.moreInfoLink.link"
                  target="_blank"
                  rel="noopener"
                  >
                  {{ mission.moreInfoLink.name }}
                  </a>
              </div>
            </a>
            </div>
            
        </article>
        </div>
    </div>
</template>

<script setup lang="ts">
import missionLinks from '../../data/missionLinks';
import { useHead } from 'nuxt/app';
useHead({
  title: 'Links - Missionary Links - Enon Baptist Church',
  meta: [
    {
      name: 'description',
      content: 'Explore the missionaries and missionary organisation links at Enon Baptist Church, Chatham. '
    }
  ]
})
</script>

<style scoped>
:root {
  --cream:    #faf7f2;
  --parchment:#f0ead8;
  --stone:    #e8e0cc;
  --ink:      #1c1a17;
  --muted:    #6b6355;
  --gold:     #9a7c3f;
  --gold-lt:  #c4a55a;
  --navy:     #1e3557;
  --navy-lt:  #2a4a7f;
  --radius:   ;
  --shadow-sm: 0 2px 8px rgba(28,26,23,0.07);
  --shadow-md: 0 6px 20px rgba(28,26,23,0.11);
  --shadow-lg: 0 12px 36px rgba(28,26,23,0.14);
}

.link {
  color: var(--navy);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.15s;
}

/* ── Layout ─────────────────────────────────────────── */
.wrapper {
  max-width: 1600px;
  margin: 0 auto;
  padding: 3rem 1.5rem 4rem;
  background: var(--cream);
  font-family:  inherit, system-ui, -apple-system, sans-serif;
  color: var(--ink);
}

/* ── Section intro ──────────────────────────────────── */
.section-intro {
  text-align: center;
  margin-bottom: 2.5rem;
  max-width: 66ch;
  margin: 0 auto;
}

.eyebrow {
  display: inline-block;
  font-family: inherit, 'Source Serif 4', serif;
  font-size: 0.75rem;
  font-weight: 300;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.6rem;
}

.section-intro h2 {
  font-family: inherit, 'Playfair Display', Georgia, serif;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  font-weight: 700;
  color: var(--navy);
  margin: 1.5rem 0 0.75rem;
  line-height: 1.15;
  max-width: 66ch;
}

.subtitle {
  max-width: 56ch;
  margin: 0 auto;
  font-size: 1rem;
  font-weight: 300;
  font-style: italic;
  color: var(--muted);
  line-height: 1.65;
}

/* ── Divider ────────────────────────────────────────── */
.section-divider {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 3.5rem 0;
  color: var(--stone);
}

.section-divider::before,
.section-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(to right, transparent, var(--stone), transparent);
}

.divider-cross {
  color: var(--gold-lt);
  font-size: 1.1rem;
  flex-shrink: 0;
}

/* ── Grid ───────────────────────────────────────────── */
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  margin-bottom: 3rem;
  margin: 3rem 1rem;
}

.mission-grid {
  grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 1024px) {
  .card-grid       { grid-template-columns: repeat(2, 1fr); }
  .mission-grid    { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .card-grid,
  .mission-grid    { grid-template-columns: 1fr; }
  .section-intro h2 { font-size: 1.7rem; }
}

/* ── Card ───────────────────────────────────────────── */
.card {
  background: #fff;
  border: 1px solid var(--parchment);
  border-radius: 16px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.22s ease, box-shadow 0.22s ease;

}

.card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-lg);
}

.card::before {
  content: '';
  display: block;
  height: 3px;
  background: linear-gradient(90deg, var(--navy), var(--gold));
}

.card-body {
  padding: 0 1.25rem 0.75rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  
}

.card-body a {
  text-decoration: none;
  color: #000;
}

.card-footer {
  padding: 0.75rem 1.25rem 1.1rem;
  border-top: 1px solid var(--parchment);
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  background: var(--cream);
}


.mission-image {
  display: flex;
  gap: 0.5rem;
  max-height: 150px;
  overflow: hidden;
}

/* equal width images */
.mission-image img {
  flex: 1;
  min-width: 0;
  width: 100%;
  max-height: 150px;
  object-fit: contain;
  display: block;
  border-radius: 6px; /* optional but helps bgColor look intentional */
}
/* ── Card typography ────────────────────────────────── */
.card-name {
  margin: 0.75rem 0;
  font-family: inherit, serif;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
}

.card-name a {
  color: var(--navy);
  text-decoration: none;
  transition: color 0.15s;
}

.card-name a:hover {
  color: var(--gold);
}
.card-details {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.card-description {
  margin: 0;
  font-size: 0.9rem;
  font-style: italic;
  font-weight: 300;
  color: var(--muted);
  line-height: 1.6;
}

.meta {
  margin: 0;
  font-size: 0.8rem;
  color: var(--muted);
  line-height: 1.4;
  display: flex;
  gap: 0.4rem;
  align-items: baseline;
}

.meta-label {
  font-family: inherit, serif;
  font-weight: 400;
  font-style: normal;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  font-size: 0.65rem;
  color: var(--gold);
  flex-shrink: 0;
}
</style>