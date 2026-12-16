<script setup lang="ts">
import Button from 'primevue/button'
import SelectButton from 'primevue/selectbutton'
import type { CampaignStep } from '@/types/campaign'

defineProps<{
  steps: CampaignStep[]
  stepIndex: number
  progress: number
  playing: boolean
}>()

const speed = defineModel<number>('speed', { required: true })

const emit = defineEmits<{
  goTo: [index: number]
  prev: []
  next: []
  togglePlay: []
}>()

const SPEEDS = [
  { label: '0.5×', value: 0.5 },
  { label: '1×', value: 1 },
  { label: '2×', value: 2 },
]
</script>

<template>
  <div
    class="absolute right-3 bottom-3 left-16 flex flex-wrap items-center gap-3 rounded-xl border border-surface-700 bg-surface-900/90 px-4 py-3 backdrop-blur"
  >
    <div class="flex gap-1">
      <Button
        label="◀"
        aria-label="이전 단계"
        severity="secondary"
        :disabled="stepIndex === 0"
        @click="emit('prev')"
      />
      <Button
        :label="playing ? '❚❚' : '▶'"
        :aria-label="playing ? '일시정지' : '재생'"
        class="w-12"
        @click="emit('togglePlay')"
      />
      <Button
        label="▶▶"
        aria-label="다음 단계"
        severity="secondary"
        :disabled="stepIndex === steps.length - 1"
        @click="emit('next')"
      />
    </div>

    <ol class="flex min-w-48 flex-1 items-center">
      <li v-for="(s, i) in steps" :key="i" class="flex flex-1 items-center last:flex-none">
        <button
          type="button"
          class="relative size-4 shrink-0 cursor-pointer rounded-full border-2"
          :class="
            i < stepIndex
              ? 'border-primary bg-primary'
              : i === stepIndex
                ? 'border-primary bg-surface-900 ring-4 ring-primary/30'
                : 'border-surface-500 bg-surface-900'
          "
          :aria-label="`${i + 1}단계 ${s.title}`"
          :title="`${s.date} · ${s.title}`"
          @click="emit('goTo', i)"
        />
        <div v-if="i < steps.length - 1" class="mx-1 h-0.5 flex-1 bg-surface-600">
          <div
            class="h-full bg-primary"
            :style="{
              width: i < stepIndex ? '100%' : i === stepIndex ? `${progress * 100}%` : '0',
            }"
          />
        </div>
      </li>
    </ol>

    <SelectButton
      v-model="speed"
      :options="SPEEDS"
      option-label="label"
      option-value="value"
      :allow-empty="false"
      size="small"
    />
  </div>
</template>
