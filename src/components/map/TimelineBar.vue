<script setup lang="ts">
import Button from 'primevue/button'
import Slider from 'primevue/slider'
import { TIMELINE_END, TIMELINE_START } from '@/composables/map/useTimeline'

defineProps<{
  playing: boolean
  eraTitle: string
}>()

const year = defineModel<number>('year', { required: true })

const emit = defineEmits<{
  togglePlay: []
  step: [delta: number]
}>()
</script>

<template>
  <div
    class="absolute right-2 bottom-2 left-14 flex flex-wrap items-center max-md:gap-2 max-md:px-2.5 max-md:py-2 md:right-3 md:bottom-3 md:left-16 gap-x-4 gap-y-2 rounded-xl border border-surface-700 bg-surface-900/90 px-4 py-3 backdrop-blur"
  >
    <div class="flex gap-1">
      <Button label="◀" aria-label="이전 해" severity="secondary" @click="emit('step', -1)" />
      <Button
        :label="playing ? '❚❚' : '▶'"
        :aria-label="playing ? '일시정지' : '재생'"
        class="w-12"
        @click="emit('togglePlay')"
      />
      <Button label="▶▶" aria-label="다음 해" severity="secondary" @click="emit('step', 1)" />
    </div>
    <div class="w-24 shrink-0">
      <div class="font-serif text-2xl leading-none font-black">{{ year }}년</div>
      <div class="mt-1 truncate text-xs text-surface-400">{{ eraTitle }}</div>
    </div>
    <div class="flex min-w-48 flex-1 items-center gap-3 text-xs text-surface-400">
      <span>{{ TIMELINE_START }}</span>
      <Slider
        v-model="year"
        :min="TIMELINE_START"
        :max="TIMELINE_END"
        class="flex-1"
        aria-label="연도"
      />
      <span>{{ TIMELINE_END }}</span>
    </div>
  </div>
</template>
