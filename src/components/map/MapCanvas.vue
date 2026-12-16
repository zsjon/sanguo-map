<script setup lang="ts">
import { computed, ref, toRef } from 'vue'
import Button from 'primevue/button'
import { GEO, project } from '@/data/geo'
import { PERSON_BY_ID } from '@/data/people'
import { PLACE_BY_ID } from '@/data/places'
import { FACTIONS_222, PROVINCES } from '@/data/regions'
import { useMapLabels } from '@/composables/map/useMapLabels'
import { useWarlordGeo } from '@/composables/map/useWarlordGeo'
import { WARLORD_COLOR, snapshotAt } from '@/data/warlords'
import { usePanZoom } from '@/composables/map/usePanZoom'
import { usePeoplePins } from '@/composables/map/usePeoplePins'
import type { MapMode, PlaceKind } from '@/types/map'
import type { AllegianceId } from '@/types/person'
import type { WarlordYear } from '@/types/warlord'

const props = defineProps<{
  mode: MapMode
  selectedPlaceId: string | null
  selectedPersonId: string | null
  visibleKinds: Record<PlaceKind, boolean>
  showPeople: boolean
  warlordYear?: WarlordYear
  selectedWarlord?: AllegianceId | null
  /** 연표 모드의 연도 */
  peopleYear?: number | null
}>()

const emit = defineEmits<{
  selectPlace: [id: string]
  selectPerson: [id: string]
  selectWarlord: [id: AllegianceId]
  openCampaign: [id: string]
}>()

const svgRef = ref<SVGSVGElement | null>(null)
const pz = usePanZoom(svgRef, {
  width: GEO.width,
  height: GEO.height,
  center: project([112, 31]),
})

const fontScale = computed(() => Math.min(1, Math.max(0.65, pz.width.value / 900)))

const { areaLabels, pins } = useMapLabels(
  pz.view,
  pz.baseK,
  toRef(props, 'mode'),
  toRef(props, 'selectedPlaceId'),
  toRef(props, 'visibleKinds'),
  fontScale,
)

const { personPins, clusters } = usePeoplePins(
  pz.view,
  pz.baseK,
  toRef(props, 'showPeople'),
  toRef(props, 'selectedPersonId'),
  computed(() => props.peopleYear ?? null),
)

const warlordGeo = useWarlordGeo(toRef(props, 'mode'))
const warlordYearGeo = computed(() =>
  (props.mode === 'warlords' || props.mode === 'timeline') && props.warlordYear
    ? warlordGeo.value?.[props.warlordYear]
    : undefined,
)
const warlordAreas = computed(() =>
  Object.entries(warlordYearGeo.value?.areas ?? {}).map(([id, d]) => ({
    id: id as AllegianceId,
    d,
    fill: id === 'none' ? 'url(#outland)' : (WARLORD_COLOR[id as AllegianceId] ?? '#888'),
  })),
)
const warlordLabels = computed(() => {
  const yearGeo = warlordYearGeo.value
  if (!yearGeo || !props.warlordYear) return []
  const r = pz.view.k / pz.baseK.value
  const size = Math.min(30, (14 + r * 5) * fontScale.value)
  return snapshotAt(props.warlordYear).rulers.flatMap((ruler) => {
    const at = ruler.labelAt ? project(ruler.labelAt) : yearGeo.labels[ruler.faction]
    if (!at) return []
    return [
      {
        id: ruler.faction,
        text: ruler.name,
        x: at[0] * pz.view.k + pz.view.tx,
        y: at[1] * pz.view.k + pz.view.ty,
        size,
      },
    ]
  })
})

const worldTransform = computed(() => `translate(${pz.view.tx},${pz.view.ty}) scale(${pz.view.k})`)

const focusPlace = (id: string, minRelZoom?: number) => {
  const place = PLACE_BY_ID.get(id)
  if (place) pz.flyTo(project(place.coord), minRelZoom)
}

const focusPerson = (id: string) => {
  const person = PERSON_BY_ID.get(id)
  if (person) focusPlace(person.base, 3)
}

// 포인터 캡처 후에는 pointerup 대상이 svg로 바뀌므로, 누른 순간의 대상을 기억해 둔다
let pressed: DOMStringMap | undefined

const onPointerDown = (e: PointerEvent) => {
  pressed = (e.target as Element).closest<SVGElement>(
    '[data-place],[data-person],[data-cluster],[data-warlord],[data-campaign]',
  )?.dataset
  pz.onPointerDown(e)
}

const onPointerUp = (e: PointerEvent) => {
  const isClick = pz.onPointerUp(e)
  if (isClick && pressed) {
    if (pressed.person) emit('selectPerson', pressed.person)
    else if (pressed.cluster) focusPlace(pressed.cluster, 2.4)
    else if (pressed.place) emit('selectPlace', pressed.place)
    else if (pressed.campaign) emit('openCampaign', pressed.campaign)
    else if (pressed.warlord) emit('selectWarlord', pressed.warlord as AllegianceId)
  }
  pressed = undefined
}

defineExpose({ focusPlace, focusPerson, fitBounds: pz.fitBounds, view: pz.view })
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
        <g v-else-if="mode === 'warlords' || mode === 'timeline'">
          <path :d="GEO.han" fill="#cdbd94" />
          <path
            v-for="a in warlordAreas"
            :key="a.id"
            :d="a.d"
            :data-warlord="a.id"
            :fill="a.fill"
            :fill-opacity="a.id === selectedWarlord ? 0.95 : 0.72"
            class="cursor-pointer"
            vector-effect="non-scaling-stroke"
            stroke="#2b1d14"
            stroke-width="0.8"
            stroke-opacity="0.5"
          />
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
        <slot name="underlay" />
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
        <path
          v-if="selectedWarlord && warlordYearGeo?.areas[selectedWarlord]"
          :d="warlordYearGeo.areas[selectedWarlord]"
          class="border"
          stroke="#fff4d6"
          stroke-width="2.5"
        />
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
        <text
          v-for="t in warlordLabels"
          :key="`wl-${t.id}`"
          class="area area--warlord"
          :x="t.x"
          :y="t.y"
          :font-size="t.size"
        >
          {{ t.text }}
        </text>
      </g>

      <slot name="overlay" :view="pz.view" />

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
      <g>
        <g
          v-for="c in clusters"
          :key="`c-${c.placeId}`"
          :data-cluster="c.placeId"
          class="cursor-pointer"
          :transform="`translate(${c.x},${c.y})`"
        >
          <title>인물 {{ c.count }}명 · 눌러서 확대</title>
          <circle r="8.5" fill="#efe5cf" stroke="#1c1a14" stroke-width="1.5" />
          <text class="cluster-count" y="3.5">{{ c.count }}</text>
        </g>
        <g
          v-for="pin in personPins"
          :key="`p-${pin.person.id}`"
          :data-person="pin.person.id"
          class="cursor-pointer"
          :transform="`translate(${pin.x},${pin.y})`"
        >
          <title>{{ pin.person.ko }} {{ pin.person.hanja }}</title>
          <circle r="9" fill="transparent" />
          <circle v-if="pin.selected" r="10" fill="none" stroke="#e0573a" stroke-width="2.5" />
          <circle
            :r="pin.selected ? 6.5 : 5"
            :fill="pin.color"
            stroke="#f4ead3"
            stroke-width="1.5"
          />
          <text
            v-if="pin.showLabel"
            class="person-label"
            :class="{ 'person-label--selected': pin.selected }"
            x="10"
            y="4"
          >
            {{ pin.person.ko }}
          </text>
        </g>
      </g>
      <slot name="top" :view="pz.view" />
    </svg>

    <slot />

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
.cluster-count {
  fill: #1c1a14;
  font: 700 10px var(--font-sans);
  text-anchor: middle;
  pointer-events: none;
}
.person-label {
  fill: #f4ead3;
  stroke: rgb(21 35 43 / 0.85);
  stroke-width: 3px;
  font: 700 12px var(--font-sans);
}
.person-label--selected {
  fill: #ffd2c4;
  font-size: 13px;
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
.area--warlord {
  fill: #fffaf0;
  font-weight: 900;
  stroke: rgb(20 12 6 / 0.7);
  stroke-width: 3px;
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
