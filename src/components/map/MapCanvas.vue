<script setup lang="ts">
import { computed, ref, toRef } from 'vue'
import Button from 'primevue/button'
import { GEO, project } from '@/data/geo'
import { PLACE_BY_ID } from '@/data/places'
import { FACTIONS_222, PROVINCES } from '@/data/regions'
import { useMapLabels } from '@/composables/map/useMapLabels'
import { usePanZoom } from '@/composables/map/usePanZoom'
import type { MapMode, PlaceKind } from '@/types/map'

const props = defineProps<{
  mode: MapMode
  selectedId: string | null
  visibleKinds: Record<PlaceKind, boolean>
}>()

const emit = defineEmits<{
  select: [id: string]
}>()

const svgRef = ref<SVGSVGElement | null>(null)
const pz = usePanZoom(svgRef, {
  width: GEO.width,
  height: GEO.height,
  center: project([112, 31]),
})

const fontScale = computed(() => {
  const w = pz.fitK.value * GEO.width
  return Math.min(1, Math.max(0.65, w / 900))
})

const { areaLabels, pins } = useMapLabels(
  pz.view,
  pz.fitK,
  toRef(props, 'mode'),
  toRef(props, 'selectedId'),
  toRef(props, 'visibleKinds'),
  fontScale,
)

const worldTransform = computed(() => `translate(${pz.view.tx},${pz.view.ty}) scale(${pz.view.k})`)

// 포인터 캡처 후에는 pointerup 대상이 svg로 바뀌므로, 누른 순간의 지명을 기억해 둔다
let pressedPlace: string | undefined

const onPointerDown = (e: PointerEvent) => {
  pressedPlace = (e.target as Element).closest<SVGElement>('[data-place]')?.dataset.place
  pz.onPointerDown(e)
}

const onPointerUp = (e: PointerEvent) => {
  const isClick = pz.onPointerUp(e)
  if (isClick && pressedPlace) emit('select', pressedPlace)
  pressedPlace = undefined
}

const focusPlace = (id: string) => {
  const place = PLACE_BY_ID.get(id)
  if (place) pz.flyTo(project(place.coord))
}

defineExpose({ focusPlace })
</script>

<template>
  <div class="relative h-full min-h-0 overflow-hidden bg-[#15232b]">
    <svg
      ref="svgRef"
      class="absolute inset-0 size-full touch-none select-none"
      :class="pz.isDragging.value ? 'cursor-grabbing' : 'cursor-grab'"
      aria-label="삼국지 시대 지도"
      @pointerdown="onPointerDown"
      @pointermove="pz.onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="pz.onPointerUp"
      @dblclick="pz.onDblClick"
    >
      <defs>
        <pattern
          id="outland"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="6" height="6" fill="#454b42" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#4d5349" stroke-width="2" />
        </pattern>
      </defs>

      <g :transform="worldTransform">
        <path
          :d="GEO.land"
          fill="url(#outland)"
          stroke="#61685d"
          vector-effect="non-scaling-stroke"
        />
        <g v-if="mode === 'han'">
          <path v-for="p in PROVINCES" :key="p.id" :d="GEO.provinces[p.id]" :fill="p.color" />
        </g>
        <g v-else>
          <path :d="GEO.han" fill="#cdbd94" />
          <path
            v-for="f in FACTIONS_222"
            :key="f.id"
            :d="GEO.factions222[f.id]"
            :fill="f.color"
            fill-opacity="0.72"
          />
        </g>
        <path
          :d="GEO.lakes"
          fill="#2d5466"
          stroke="#4f7d92"
          stroke-width="0.8"
          vector-effect="non-scaling-stroke"
        />
        <path
          :d="GEO.rivers.minor"
          class="river"
          stroke="#5b8ea3"
          stroke-width="0.7"
          stroke-opacity="0.8"
        />
        <path :d="GEO.rivers.medium" class="river" stroke="#4f86a0" stroke-width="1.2" />
        <path :d="GEO.rivers.major" class="river" stroke="#3f7a98" stroke-width="2.4" />
        <g v-if="mode === 'han'">
          <path
            v-for="p in PROVINCES"
            :key="p.id"
            :d="GEO.provinces[p.id]"
            class="border"
            stroke="#7a3322"
            stroke-width="1.3"
            stroke-dasharray="5 3"
            stroke-opacity="0.75"
          />
        </g>
        <path :d="GEO.han" class="border" stroke="#5a2216" stroke-width="2.2" />
      </g>

      <g>
        <text
          v-for="t in areaLabels"
          :key="t.key"
          :class="`area area--${t.cls}`"
          :x="t.x"
          :y="t.y"
          :font-size="t.size"
          :transform="t.rotate ? `rotate(${t.rotate} ${t.x} ${t.y})` : undefined"
        >
          {{ t.text }}
        </text>
      </g>

      <g>
        <g
          v-for="pin in pins"
          :key="pin.place.id"
          :data-place="pin.place.id"
          class="cursor-pointer"
          :transform="`translate(${pin.x},${pin.y})`"
        >
          <circle r="14" fill="transparent" />
          <circle v-if="pin.selected" r="13" fill="none" stroke="#e0573a" stroke-width="2.5" />
          <rect
            v-if="pin.place.kind === 'capital'"
            x="-6"
            y="-6"
            width="12"
            height="12"
            fill="#c8402b"
            stroke="#f4ead3"
            stroke-width="2"
            transform="rotate(45)"
          />
          <circle
            v-else-if="pin.place.kind === 'city'"
            r="4.5"
            fill="#1c1a14"
            stroke="#f4ead3"
            stroke-width="2"
          />
          <template v-else>
            <path d="M-5-5L5 5M5-5L-5 5" stroke="#f4ead3" stroke-width="5" stroke-linecap="round" />
            <path
              d="M-5-5L5 5M5-5L-5 5"
              stroke="#a3261b"
              stroke-width="2.6"
              stroke-linecap="round"
            />
          </template>
        </g>
        <template v-for="pin in pins" :key="`l-${pin.place.id}`">
          <text
            v-if="pin.label"
            :data-place="pin.place.id"
            class="place-label cursor-pointer"
            :class="{
              'place-label--capital': pin.place.kind === 'capital',
              'place-label--selected': pin.selected,
            }"
            :x="pin.label.x"
            :y="pin.label.y"
          >
            {{ pin.place.ko }}
            <tspan dx="4">{{ pin.place.hanja }}</tspan>
          </text>
        </template>
      </g>
    </svg>

    <div class="absolute bottom-3 left-3 flex flex-col gap-1">
      <Button label="+" aria-label="확대" severity="secondary" @click="pz.zoomAt(1.5)" />
      <Button label="−" aria-label="축소" severity="secondary" @click="pz.zoomAt(1 / 1.5)" />
      <Button
        label="전체"
        aria-label="전체 보기"
        severity="secondary"
        size="small"
        @click="pz.fit"
      />
    </div>
  </div>
</template>

<style scoped>
/* SVG 텍스트 외곽선(paint-order)과 stroke 고정은 유틸리티로 표현이 어려워 CSS로 둔다 */
.river,
.border {
  fill: none;
  vector-effect: non-scaling-stroke;
}
text {
  font-family: var(--font-serif);
  paint-order: stroke;
  stroke-linejoin: round;
}
.place-label {
  fill: #1c1a14;
  stroke: rgb(236 224 196 / 0.85);
  stroke-width: 3px;
  font-weight: 700;
  font-size: 13px;
}
.place-label tspan {
  font-weight: 500;
  font-size: 11px;
  fill: #4a4234;
}
.place-label--capital {
  font-size: 15px;
  font-weight: 900;
}
.place-label--selected {
  fill: #e0573a;
}
.area {
  text-anchor: middle;
  font-weight: 700;
  pointer-events: none;
}
.area--province {
  fill: rgb(60 40 20 / 0.55);
  font-weight: 900;
  letter-spacing: 0.15em;
}
.area--faction {
  fill: rgb(255 255 255 / 0.9);
  font-weight: 900;
  stroke: rgb(0 0 0 / 0.25);
  stroke-width: 2px;
}
.area--people {
  fill: rgb(225 215 190 / 0.55);
  font-size: 15px;
  letter-spacing: 0.2em;
}
.area--water {
  fill: #9cc3d3;
  font-size: 12px;
  font-weight: 500;
}
.area--mountain {
  fill: rgb(80 60 35 / 0.6);
  font-size: 12px;
  letter-spacing: 0.3em;
}
</style>
