<script setup lang="ts">
import { ALLEGIANCE_BY_ID } from '@/data/allegiances'
import { GEO } from '@/data/geo'
import { PROVINCES } from '@/data/regions'
import type { ProvinceId } from '@/types/map'
import type { AllegianceId } from '@/types/person'

defineProps<{
  territory: Partial<Record<ProvinceId, AllegianceId>>
  ancientRivers: { label: string; d: string }[]
}>()
</script>

<template>
  <g>
    <path :d="GEO.han" fill="#cdbd94" />
    <path
      v-for="p in PROVINCES"
      :key="p.id"
      :d="GEO.provinces[p.id]"
      class="territory"
      :fill="territory[p.id] ? ALLEGIANCE_BY_ID[territory[p.id]!].color : '#cdbd94'"
      fill-opacity="0.42"
    />
    <g v-for="r in ancientRivers" :key="r.label">
      <path :d="r.d" class="ancient-river" />
    </g>
  </g>
</template>

<style scoped>
/* 영역 색이 바뀔 때의 전환과 고정 굵기 선은 SVG 속성만으로 표현할 수 없어 CSS로 둔다 */
.territory {
  transition: fill 0.9s ease;
}
.ancient-river {
  fill: none;
  stroke: #2f7fb0;
  stroke-width: 3;
  stroke-dasharray: 8 5;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
</style>
