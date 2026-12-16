<script setup lang="ts">
import { computed } from 'vue'
import { project } from '@/data/geo'
import { PLACE_BY_ID } from '@/data/places'
import type { ViewState } from '@/composables/map/useMapLabels'
import type { Campaign } from '@/types/campaign'

const props = defineProps<{
  view: ViewState
  campaigns: Campaign[]
}>()

const markers = computed(() =>
  props.campaigns.flatMap((c) => {
    const place = PLACE_BY_ID.get(c.place)
    if (!place) return []
    const [x, y] = project(place.coord)
    return [
      {
        id: c.id,
        label: c.ko,
        x: x * props.view.k + props.view.tx,
        y: y * props.view.k + props.view.ty,
      },
    ]
  }),
)
</script>

<template>
  <g>
    <g
      v-for="m in markers"
      :key="m.id"
      :data-campaign="m.id"
      class="cursor-pointer"
      :transform="`translate(${m.x},${m.y})`"
    >
      <circle r="18" class="pulse" />
      <circle r="11" fill="#c8402b" stroke="#fff4d6" stroke-width="2" />
      <text class="glyph" y="4">戰</text>
      <text class="label" x="15" y="-12">{{ m.label }}</text>
    </g>
  </g>
</template>

<style scoped>
/* 펄스 애니메이션과 SVG 텍스트 외곽선은 유틸리티로 표현이 어려워 CSS로 둔다 */
.pulse {
  fill: none;
  stroke: #e0573a;
  stroke-width: 2;
  animation: pulse 1.6s ease-out infinite;
  transform-origin: center;
  transform-box: fill-box;
}
@keyframes pulse {
  from {
    opacity: 0.9;
    transform: scale(0.6);
  }
  to {
    opacity: 0;
    transform: scale(1.6);
  }
}
text {
  font-family: var(--font-serif);
  paint-order: stroke;
  stroke-linejoin: round;
}
.glyph {
  fill: #fff4d6;
  font-size: 11px;
  font-weight: 900;
  text-anchor: middle;
}
.label {
  fill: #fff4d6;
  stroke: rgb(20 12 6 / 0.8);
  stroke-width: 3px;
  font-size: 14px;
  font-weight: 900;
}
</style>
