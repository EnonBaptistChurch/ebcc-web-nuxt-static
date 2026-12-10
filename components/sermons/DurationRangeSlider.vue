<template>
  <div class="duration-range">
    <div class="label-row">
      <span class="label">Duration</span>
      <output class="value">{{ modelValue[0] }}–{{ modelValue[1] }} min</output>
    </div>

    <div class="slider">
      <div class="track" />
      <div class="fill" :style="{ left: `${leftPct}%`, right: `${100 - rightPct}%` }" />
      <input
        type="range"
        :min="bounds[0]"
        :max="bounds[1]"
        :step="step"
        :value="modelValue[0]"
        aria-label="Minimum duration in minutes"
        @input="onMin"
      />
      <input
        type="range"
        :min="bounds[0]"
        :max="bounds[1]"
        :step="step"
        :value="modelValue[1]"
        aria-label="Maximum duration in minutes"
        @input="onMax"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    modelValue: [number, number]
    bounds: [number, number]
    step?: number
  }>(),
  { step: 1 }
)

const emit = defineEmits<{ 'update:modelValue': [value: [number, number]] }>()

const span = computed(() => props.bounds[1] - props.bounds[0] || 1)
const leftPct = computed(() => ((props.modelValue[0] - props.bounds[0]) / span.value) * 100)
const rightPct = computed(() => ((props.modelValue[1] - props.bounds[0]) / span.value) * 100)

const onMin = (e: Event) => {
  const v = Number((e.target as HTMLInputElement).value)
  emit('update:modelValue', [Math.min(v, props.modelValue[1]), props.modelValue[1]])
  // keep the handle from visually passing the other one
  ;(e.target as HTMLInputElement).value = String(Math.min(v, props.modelValue[1]))
}

const onMax = (e: Event) => {
  const v = Number((e.target as HTMLInputElement).value)
  emit('update:modelValue', [props.modelValue[0], Math.max(v, props.modelValue[0])])
  ;(e.target as HTMLInputElement).value = String(Math.max(v, props.modelValue[0]))
}
</script>

<style scoped>
.duration-range {
  margin-bottom: 1.25rem;
}

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
}

.label {
  font-weight: 600;
}

.value {
  color: #555;
  font-variant-numeric: tabular-nums;
}

.slider {
  position: relative;
  height: 1.5rem;
}

.track,
.fill {
  position: absolute;
  top: 50%;
  height: 4px;
  transform: translateY(-50%);
  border-radius: 2px;
}

.track {
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.12);
}

.fill {
  background: #2f5d8a; /* swap for your brand colour */
}

/* Two inputs stacked; only the thumbs receive pointer events */
.slider input[type='range'] {
  position: absolute;
  inset: 0;
  width: 100%;
  margin: 0;
  background: none;
  pointer-events: none;
  appearance: none;
  -webkit-appearance: none;
}

.slider input[type='range']::-webkit-slider-runnable-track {
  background: transparent;
}

.slider input[type='range']::-moz-range-track {
  background: transparent;
}

.slider input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  pointer-events: auto;
  width: 1.125rem;
  height: 1.125rem;
  border-radius: 50%;
  background: #fff;
  border: 2px solid #2f5d8a;
  cursor: pointer;
}

.slider input[type='range']::-moz-range-thumb {
  pointer-events: auto;
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background: #fff;
  border: 2px solid #2f5d8a;
  cursor: pointer;
}

.slider input[type='range']:focus-visible::-webkit-slider-thumb {
  outline: 2px solid #2f5d8a;
  outline-offset: 2px;
}

.slider input[type='range']:focus-visible::-moz-range-thumb {
  outline: 2px solid #2f5d8a;
  outline-offset: 2px;
}
</style>