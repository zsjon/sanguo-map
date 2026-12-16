<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ALLEGIANCE_BY_ID } from '@/data/allegiances'
import { EVENT_GLYPH } from '@/composables/campaign/useCampaignOverlay'
import type { Campaign, CampaignEventKind } from '@/types/campaign'

defineProps<{
  campaign: Campaign
  stepIndex: number
}>()

const emit = defineEmits<{
  goTo: [index: number]
}>()

const MOVE_LEGEND = [
  { label: '진군', dash: undefined },
  { label: '기습·우회', dash: '12 7' },
  { label: '양동', dash: '2 7' },
  { label: '보급', dash: '5 5' },
  { label: '퇴각·투항', dash: '9 5' },
]
const EVENT_LEGEND: { kind: CampaignEventKind; label: string }[] = [
  { kind: 'battle', label: '전투' },
  { kind: 'siege', label: '포위' },
  { kind: 'surrender', label: '투항' },
  { kind: 'fall', label: '함락' },
  { kind: 'death', label: '죽음' },
  { kind: 'info', label: '사건' },
]
</script>

<template>
  <div class="flex h-full flex-col">
    <div class="min-h-0 flex-1 overflow-auto">
      <div class="border-b border-surface-700 p-4">
        <RouterLink
          :to="campaign.journeyOf ? { name: 'map' } : { name: 'campaigns' }"
          class="mb-2 inline-block text-xs text-surface-400 hover:text-primary"
        >
          {{ campaign.journeyOf ? '◀ 지도로' : '◀ 전투 목록' }}
        </RouterLink>
        <div class="text-sm font-bold text-primary">
          {{ campaign.period }} · {{ campaign.chapters }}
        </div>
        <h2 class="font-serif text-2xl font-black">
          {{ campaign.ko }}
          <span class="text-base font-medium text-surface-400">{{ campaign.hanja }}</span>
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-surface-300">{{ campaign.summary }}</p>
      </div>

      <ol class="p-2">
        <li v-for="(s, i) in campaign.steps" :key="i">
          <button
            type="button"
            class="w-full cursor-pointer rounded-lg px-3 py-2 text-left hover:bg-surface-800"
            :class="i === stepIndex ? 'bg-surface-800 ring-1 ring-primary' : ''"
            @click="emit('goTo', i)"
          >
            <div class="text-xs text-surface-400">{{ i + 1 }}. {{ s.date }}</div>
            <div class="font-bold" :class="{ 'text-primary': i === stepIndex }">{{ s.title }}</div>
          </button>
        </li>
      </ol>
    </div>

    <div class="shrink-0 border-t border-surface-700 p-4 text-xs text-surface-300">
      <div class="mb-2 flex flex-wrap gap-x-3 gap-y-1">
        <span v-for="s in campaign.sides" :key="s.faction" class="flex items-center gap-1">
          <span
            class="size-2.5 rounded-full"
            :style="{ background: ALLEGIANCE_BY_ID[s.faction].color }"
          />
          {{ s.label }}
        </span>
      </div>
      <div class="mb-2 grid grid-cols-2 gap-x-3 gap-y-1">
        <span v-for="m in MOVE_LEGEND" :key="m.label" class="flex items-center gap-1.5">
          <svg width="28" height="8" aria-hidden="true">
            <line
              x1="1"
              y1="4"
              x2="27"
              y2="4"
              stroke="currentColor"
              stroke-width="3"
              :stroke-dasharray="m.dash"
            />
          </svg>
          {{ m.label }}
        </span>
      </div>
      <div class="flex flex-wrap gap-x-3 gap-y-1">
        <span v-for="e in EVENT_LEGEND" :key="e.kind" class="flex items-center gap-1">
          <span
            class="grid size-4 place-items-center rounded-full bg-surface-600 font-serif text-[10px] font-black"
          >
            {{ EVENT_GLYPH[e.kind] }}
          </span>
          {{ e.label }}
        </span>
      </div>
    </div>
  </div>
</template>
