<script setup lang="ts">
import type { CampaignEventKind } from '@/types/campaign'

defineProps<{
  events: {
    key: string
    x: number
    y: number
    glyph: string
    kind: CampaignEventKind
    label: string
    color: string
  }[]
}>()
</script>

<template>
  <g class="pointer-events-none">
    <g v-for="e in events" :key="e.key" class="event" :transform="`translate(${e.x},${e.y})`">
      <circle
        v-if="e.kind === 'battle' || e.kind === 'siege'"
        r="16"
        class="event-pulse"
        :stroke="e.color"
      />
      <circle r="11" :fill="e.color" stroke="#fff8e8" stroke-width="2" />
      <text class="event-glyph" y="4.5">{{ e.glyph }}</text>
      <text class="event-label" x="16" y="-10">{{ e.label }}</text>
    </g>
  </g>
</template>

<style scoped>
/* 등장·맥박 애니메이션과 글자 외곽선은 CSS로 둔다 */
.event {
  animation: event-in 0.4s ease-out;
}
.event-pulse {
  fill: none;
  stroke-width: 3;
  transform-box: fill-box;
  transform-origin: center;
  animation: pulse 1.6s ease-out infinite;
}
.event-glyph {
  fill: #fff8e8;
  font: 900 12px var(--font-serif);
  text-anchor: middle;
}
.event-label {
  fill: #1c1a14;
  font: 700 13px var(--font-sans);
  paint-order: stroke;
  stroke: rgb(255 248 232 / 0.92);
  stroke-width: 4px;
  stroke-linejoin: round;
}
@keyframes pulse {
  from {
    transform: scale(0.7);
    opacity: 1;
  }
  to {
    transform: scale(1.9);
    opacity: 0;
  }
}
@keyframes event-in {
  from {
    opacity: 0;
  }
}
</style>
