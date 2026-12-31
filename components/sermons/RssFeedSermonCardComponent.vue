<template>
  <article class="card" :class="{ chosen: chosenPodcast }">
    <div class="main">
      <div class="media">
        <button
          type="button"
          class="thumbnail"
          :aria-label="isPlayingThis ? 'Pause episode' : 'Play episode'"
          @click="play(episode)"
        >
          <img :src="episode.itunes.image" alt="" loading="lazy" />
          <span class="play-button" :class="{ active: isPlayingThis }">
            <component :is="isPlayingThis ? PauseIcon : PlayIcon" width="16" height="16" fill="#fff" />
          </span>
        </button>

        <span
          v-if="episode.itunes.duration"
          class="duration duration-below"
          :title="episode.itunes.duration"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm.5-13H11v6l5.2 3.1.8-1.3-4.5-2.7V7z"
            />
          </svg>
          {{ shortDuration }}
        </span>
      </div>

      <div class="info">
        <div class="card-header">
          <h2 class="card-title" :title="snippet ? snippet.title : episode.title">
            {{ displayTitle }}
          </h2>

          <span
            v-if="episode.itunes.duration"
            class="duration duration-top"
            :title="episode.itunes.duration"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm.5-13H11v6l5.2 3.1.8-1.3-4.5-2.7V7z"
              />
            </svg>
            {{ episode.itunes.duration }}
          </span>
        </div>

        <template v-if="snippet">
          <p v-if="snippet.passage" class="card-passage">{{ snippet.passage }}</p>

          <p class="card-speaker">
            <img
              v-if="speakerAvatar"
              :src="speakerAvatar"
              :alt="snippet.speaker.name"
              class="avatar"
              width="28"
              height="28"
              loading="lazy"
            />
            <span>{{ snippet.speaker.name }}</span>
            <button
              v-if="snippet.speaker.information"
              type="button"
              class="speaker-info"
              aria-label="Speaker information"
              :aria-expanded="activeInfo"
              @click.stop="activeInfo = !activeInfo"
              @keydown.esc="activeInfo = false"
              @blur="activeInfo = false"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm1 13h-2v-8h2v8z"
                />
              </svg>
              <span v-if="activeInfo" class="tooltip" role="tooltip">
                {{ snippet.speaker.information }}
              </span>
            </button>
          </p>

          <p class="meta">
            {{ getUkDateString(snippet.formattedDate) }}
            <template v-if="snippet.service"> · {{ snippet.service }}</template>
          </p>

          <ul v-if="seriesList.length" class="tags" aria-label="Series">
            <li v-for="s in seriesList" :key="s" class="tag">{{ s }}</li>
          </ul>
        </template>
      </div>
    </div>

    <a
      :href="episode.link"
      target="_blank"
      rel="noopener noreferrer"
      class="spotify-logo"
      aria-label="Listen on Spotify"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512" aria-hidden="true">
        <path
          fill="#1ed760"
          d="M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248 248-111.1 248-248S384.9 8 248 8Z"
        />
        <path
          d="M406.6 231.1c-5.2 0-8.4-1.3-12.9-3.9-71.2-42.5-198.5-52.7-280.9-29.7-3.6 1-8.1 2.6-12.9 2.6-13.2 0-23.3-10.3-23.3-23.6 0-13.6 8.4-21.3 17.4-23.9 35.2-10.3 74.6-15.2 117.5-15.2 73 0 149.5 15.2 205.4 47.8 7.8 4.5 12.9 10.7 12.9 22.6 0 13.6-11 23.3-23.2 23.3zm-31 76.2c-5.2 0-8.7-2.3-12.3-4.2-62.5-37-155.7-51.9-238.6-29.4-4.8 1.3-7.4 2.6-11.9 2.6-10.7 0-19.4-8.7-19.4-19.4s5.2-17.8 15.5-20.7c27.8-7.8 56.2-13.6 97.8-13.6 64.9 0 127.6 16.1 177 45.5 8.1 4.8 11.3 11 11.3 19.7-.1 10.8-8.5 19.5-19.4 19.5zm-26.9 65.6c-4.2 0-6.8-1.3-10.7-3.6-62.4-37.6-135-39.2-206.7-24.5-3.9 1-9 2.6-11.9 2.6-9.7 0-15.8-7.7-15.8-15.8 0-10.3 6.1-15.2 13.6-16.8 81.9-18.1 165.6-16.5 237 26.2 6.1 3.9 9.7 7.4 9.7 16.5s-7.1 15.4-15.2 15.4z"
        />
      </svg>
    </a>
  </article>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { PodcastItem } from '~/types/SermonPodcasts'
import PlayIcon from '../widgets/audio/icons/PlayIcon.vue'
import PauseIcon from '../widgets/audio/icons/PauseIcon.vue'
import { getUkDateString } from '../../composables/useDateToText'
import { useAudioPlayer } from '../../composables/useAudioPlayer'

const props = defineProps<{
  episode: PodcastItem
  choosePodcast: (episode: PodcastItem) => void
  chosenPodcast: boolean
  player: ReturnType<typeof useAudioPlayer>
}>()

const SPEAKER_AVATARS: Record<string, string> = {
  'Pastor Paul Relf': '/images/leaders/PR-8258-320.webp',
}

const activeInfo = ref(false)

const snippet = computed(() => props.episode.parsedSnippet)

// Prefer the condensed title; fall back to the full one
const displayTitle = computed(
  () => snippet.value?.condensedTitle?.trim() || snippet.value?.title || props.episode.title,
)

// Turns "00:22:17" -> "22m", "01:12:45" -> "1h 12m", "22:17" -> "22m"
const shortDuration = computed(() => {
  const raw = props.episode.itunes.duration?.trim()
  if (!raw) return ''

  const parts = raw.split(':').map(Number)
  if (parts.some(Number.isNaN)) return raw

  let hours = 0
  let minutes = 0
  let seconds = 0

  if (parts.length === 3) {
    hours = parts[0] ?? 0
    minutes = parts[1] ?? 0
    seconds = parts[2] ?? 0
  } else if (parts.length === 2) {
    minutes = parts[0] ?? 0
    seconds = parts[1] ?? 0
  } else {
    seconds = parts[0] ?? 0
  }

  minutes += Math.round(seconds / 60)
  if (minutes >= 60) {
    hours += Math.floor(minutes / 60)
    minutes %= 60
  }

  if (hours > 0) return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`
  return `${Math.max(1, minutes)}m`
})

const speakerAvatar = computed(() => SPEAKER_AVATARS[snippet.value?.speaker.name ?? ''])

const seriesList = computed<string[]>(() => {
  const s = snippet.value?.series
  return Array.isArray(s) ? s.filter(Boolean) : []
})

const isPlayingThis = computed(() => props.chosenPodcast && props.player.isPlaying.value)

function play(episode: PodcastItem) {
  props.player.setInitialStart(true)
  if (!props.chosenPodcast) props.choosePodcast(episode)
  else props.player.togglePlay()
}
</script>

<style scoped>
.card {
  --accent: #6b64c7;
  --muted: #6b6b76;

  container-type: inline-size;
  container-name: podcast-card;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
  background: #fff;
  border: 1px solid #e5e5ea;
  border-radius: 12px;
  transition:
    box-shadow 0.2s ease,
    border-color 0.2s ease;
}

.card:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
}

.card.chosen {
  background: #f1f0f9;
  border-color: #8f8ac4;
  box-shadow: 0 0 0 2px rgba(143, 138, 196, 0.25);
}

.main {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}

.media {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
}

/* Thumbnail */
.thumbnail {
  position: relative;
  width: 84px;
  height: 84px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  overflow: hidden;
  background: #ddd;
  cursor: pointer;
}

.thumbnail img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.thumbnail:hover img {
  transform: scale(1.06);
}

.thumbnail:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

.play-button {
  position: absolute;
  inset: 0;
  margin: auto;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  background: rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(2px);
  border-radius: 50%;
  transition: background 0.2s ease;
}

.thumbnail:hover .play-button,
.play-button.active {
  background: var(--accent);
}

/* Info */
.info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info p {
  margin: 0;
}

.card-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}

.card-title {
  margin: 0;
  font-size: clamp(0.9rem, 2.5vw, 1rem);
  font-weight: 700;
  line-height: 1.25;
  color: #1c1c28;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow: hidden;
}

.duration {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.8rem;
  color: #888;
  white-space: nowrap;
}

.duration-top {
  padding-top: 0.1rem;
}

.duration-below {
  display: none;
  font-size: 0.75rem;
}

@container podcast-card (max-width: 360px) {
  .duration-top {
    display: none;
  }

  .duration-below {
    display: inline-flex;
  }
}

.card-passage {
  font-size: clamp(0.7rem, 2.5vw, 0.85rem);
  font-weight: 600;
  color: var(--nav-bar-bg-color);
}

.card-speaker {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: clamp(0.75rem, 2.5vw, 0.95rem);
  font-weight: 500;
  color: #444;
}

.avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow:
    0 0 0 2px #fff,
    0 0 0 3px #e5e7eb;
}

.meta {
  padding-right: 2rem; /* keep clear of the Spotify icon */
  font-size: clamp(0.75rem, 2.5vw, 0.85rem);
  color: var(--muted);
}

/* Series tags */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin: 0.2rem 0 0;
  padding: 0 2rem 0 0; /* keep clear of the Spotify icon */
  list-style: none;
}

.tag {
  padding: 0.1rem 0.55rem;
  font-size: clamp(0.5rem, 2.5vw, 0.75rem);
  font-weight: 500;
  line-height: 1.4;
  color: #fff;
  background: var(--nav-bar-bg-color);
  border-radius: 999px;
}

/* Speaker tooltip */
.speaker-info {
  position: relative;
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  color: #777;
  background: #eee;
  cursor: pointer;
}

.speaker-info:hover,
.speaker-info:focus-visible {
  color: var(--nav-bar-bg-color);
  background: #e0def3;
  outline: none;
}

.tooltip {
  position: absolute;
  left: 0;
  top: 130%;
  z-index: 10;
  width: max-content;
  max-width: 220px;
  padding: 6px 10px;
  font-size: 0.8rem;
  font-weight: 400;
  line-height: 1.35;
  text-align: left;
  color: #fff;
  background: #2b2b38;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
}

/* Spotify (bottom right) */
.spotify-logo {
  position: absolute;
  right: 0.85rem;
  bottom: 0.85rem;
  display: flex;
  width: 24px;
  height: 24px;
  transition: transform 0.2s ease;
}

.spotify-logo:hover,
.spotify-logo:focus-visible {
  transform: scale(1.2);
}

@media (prefers-reduced-motion: reduce) {
  .card,
  .thumbnail img,
  .spotify-logo {
    transition: none;
  }
}
</style>