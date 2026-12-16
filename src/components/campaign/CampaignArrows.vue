<script setup lang="ts">
import type { MoveKind } from '@/types/campaign'

defineProps<{
  arrows: {
    key: string
    d: string
    head: string
    color: string
    width: number
    dash?: string
    kind: MoveKind
    past: boolean
    label: { x: number; y: number; text: string } | null
  }[]
  riverLabels: { label: string; x: number; y: number }[]
}>()
</script>

<template>
  <g class="pointer-events-none">
    <text v-for="r in riverLabels" :key="r.label" class="river-label" :x="r.x" :y="r.y - 8">
      {{ r.label }}
    </text>
    <g v-for="a in arrows" :key="a.key" :opacity="a.past ? 0.22 : a.kind === 'feint' ? 0.85 : 1">
      <path :d="a.d" class="arrow-casing" :stroke-width="a.width + 3" :stroke-dasharray="a.dash" />
      <path
        :d="a.d"
        class="arrow-line"
        :stroke="a.color"
        :stroke-width="a.width"
        :stroke-dasharray="a.dash"
      />
      <polygon :points="a.head" :fill="a.color" class="arrow-head" />
    </g>
    <template v-for="a in arrows" :key="`l-${a.key}`">
      <text v-if="a.label" class="arrow-label" :x="a.label.x" :y="a.label.y - 10">
        {{ a.label.text }}
      </text>
    </template>
  </g>
</template>

<style scoped>
/* 화면 좌표 레이어의 선 끝 처리와 글자 외곽선은 CSS로 둔다 */
.arrow-casing {
  fill: none;
  stroke: rgb(255 248 232 / 0.9);
  stroke-linecap: round;
  stroke-linejoin: round;
}
.arrow-line {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.arrow-head {
  stroke: rgb(255 248 232 / 0.9);
  stroke-width: 2;
  stroke-linejoin: round;
}
.arrow-label {
  fill: #fff8e8;
  font: 700 12.5px var(--font-sans);
  text-anchor: middle;
  paint-order: stroke;
  stroke: rgb(20 18 14 / 0.85);
  stroke-width: 3.5px;
  stroke-linejoin: round;
}
.river-label {
  fill: #1f5f86;
  font: 700 12px var(--font-serif);
  text-anchor: middle;
  paint-order: stroke;
  stroke: rgb(236 224 196 / 0.85);
  stroke-width: 3px;
}
</style>
