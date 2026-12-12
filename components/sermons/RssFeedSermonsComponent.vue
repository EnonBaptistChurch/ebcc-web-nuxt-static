<template>
  <div class="sermon-widget">
    <ul class="cards-list">
      <SermonsRssFeedSermonCardComponent
        v-for="episode in filteredEpisodes"
        :key="episode.guid"
        class="card"
        :episode="episode"
        :choosePodcast="choosePodcast"
        :chosenPodcast="isChosenPodcast(episode)"
        :player="player"
      />
    </ul>

    <p v-if="filteredEpisodes.length === 0" class="no-results">No sermons found.</p>

    <div v-if="hasMoreEpisodes" class="show-more">
      <button @click="showMore">Show More</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { PodcastItem } from '~/types/SermonPodcasts'
import SermonsRssFeedSermonCardComponent from './RssFeedSermonCardComponent.vue'
import { useAudioPlayer } from '../../composables/useAudioPlayer'

const props = defineProps<{
  episodes: PodcastItem[]   // already filtered by the page
  choosePodcast: (episode: PodcastItem) => void
  chosenPodcast: PodcastItem
  player: ReturnType<typeof useAudioPlayer>
}>()

const visibleCount = ref(10)
const increment = 10

// Back to the first page whenever the filters change the result set
watch(() => props.episodes, () => { visibleCount.value = 10 })

const filteredEpisodes = computed(() => {
  let list = props.episodes
  if (props.chosenPodcast) {
    list = [
      ...list.filter(ep => ep.guid === props.chosenPodcast.guid),
      ...list.filter(ep => ep.guid !== props.chosenPodcast.guid)
    ]
  }
  return list.slice(0, visibleCount.value)
})

const hasMoreEpisodes = computed(() => visibleCount.value < props.episodes.length)
const showMore = () => { visibleCount.value += increment }
const isChosenPodcast = (episode: PodcastItem) => props.chosenPodcast?.guid === episode.guid
</script>

<style scoped>
.sermon-widget {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.cards-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.no-results {
  text-align: center;
  font-style: italic;
  margin-top: 1rem;
}

.show-more {
  display: flex;
  justify-content: center;
  margin-top: 1rem;
}
.show-more button {
  background-color: #0077cc;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1.25rem;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
}
.show-more button:hover {
  background-color: #005fa3;
  transform: scale(1.05);
}
</style>