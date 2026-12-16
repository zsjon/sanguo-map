import { computed, type Ref } from 'vue'
import { project } from '@/data/geo'
import { PLACES } from '@/data/places'
import { FACTIONS_222, MOUNTAINS, PEOPLES, PROVINCES, WATERS } from '@/data/regions'
import type { MapMode, Place, PlaceKind } from '@/types/map'

export interface ViewState {
  k: number
  tx: number
  ty: number
}

export interface AreaText {
  key: string
  cls: 'province' | 'faction' | 'people' | 'water' | 'mountain'
  x: number
  y: number
  text: string
  size?: number
  rotate?: number
}

export interface PlacePin {
  place: Place
  x: number
  y: number
  selected: boolean
  label?: { x: number; y: number }
}

const KIND_ORDER: Record<PlaceKind, number> = { capital: 0, city: 1, battle: 2 }
// 확대 배율(맞춤 배율 대비)이 이 값을 넘으면 지명 라벨을 보여준다
const LABEL_ZOOM: Record<PlaceKind, number> = { capital: 0, city: 1.35, battle: 2.1 }
const PIN_ZOOM: Record<PlaceKind, number> = { capital: 0, city: 0.85, battle: 1.2 }

const PROJECTED = PLACES.map((place) => ({ place, p: project(place.coord) }))

export function useMapLabels(
  view: ViewState,
  fitK: Ref<number>,
  mode: Ref<MapMode>,
  selectedId: Ref<string | null>,
  visibleKinds: Ref<Record<PlaceKind, boolean>>,
  fontScale: Ref<number>,
) {
  const rel = computed(() => view.k / fitK.value)
  const toScreen = ([x, y]: [number, number]) =>
    [x * view.k + view.tx, y * view.k + view.ty] as const

  const areaLabels = computed<AreaText[]>(() => {
    const out: AreaText[] = []
    const r = rel.value
    if (mode.value === 'han') {
      if (r < 5)
        for (const p of PROVINCES) {
          const [x, y] = toScreen(project(p.coord))
          out.push({
            key: p.id,
            cls: 'province',
            x,
            y,
            text: `${p.ko} ${p.hanja}`,
            size: Math.min(30, (15 + r * 4) * fontScale.value),
          })
        }
    } else if (mode.value === 'threeKingdoms') {
      for (const f of FACTIONS_222) {
        const [x, y] = toScreen(project(f.coord))
        out.push({
          key: f.id,
          cls: 'faction',
          x,
          y,
          text: f.hanja,
          size: Math.min(64, (26 + r * 8) * fontScale.value),
        })
      }
    }
    if (r < 4)
      for (const p of PEOPLES) {
        const [x, y] = toScreen(project(p.coord))
        out.push({ key: `pe-${p.ko}`, cls: 'people', x, y, text: `${p.ko} ${p.hanja}` })
      }
    if (r > 1.6) {
      for (const w of WATERS) {
        const [x, y] = toScreen(project(w.coord))
        out.push({
          key: `w-${w.ko}`,
          cls: 'water',
          x,
          y,
          text: `${w.ko} ${w.hanja}`,
          rotate: w.rotate,
        })
      }
      if (mode.value === 'han')
        for (const m of MOUNTAINS) {
          const [x, y] = toScreen(project(m.coord))
          out.push({ key: `m-${m.ko}`, cls: 'mountain', x, y, text: m.ko })
        }
    }
    return out
  })

  // 우선순위(선택 > 도읍 > 거점 > 전투지) 순으로 라벨을 놓고, 겹치면 라벨만 생략한다
  const pins = computed<PlacePin[]>(() => {
    const r = rel.value
    const placed: [number, number, number, number][] = []
    const sel = selectedId.value
    const items = PROJECTED.filter(
      ({ place }) => place.id === sel || place.kind === 'capital' || visibleKinds.value[place.kind],
    ).sort(
      (a, b) =>
        Number(b.place.id === sel) - Number(a.place.id === sel) ||
        KIND_ORDER[a.place.kind] - KIND_ORDER[b.place.kind],
    )

    const out: PlacePin[] = []
    for (const { place, p } of items) {
      const selected = place.id === sel
      if (!selected && r < PIN_ZOOM[place.kind]) continue
      const [x, y] = toScreen(p)
      const pin: PlacePin = { place, x, y, selected }
      if (selected || r >= LABEL_ZOOM[place.kind]) {
        const fs = place.kind === 'capital' ? 15 : 13
        const w = place.ko.length * fs + place.hanja.length * 11 + 8
        const lx = place.labelSide === 'left' ? x - 9 - w : x + 9
        const ly = y + 5
        const box: [number, number, number, number] = [lx - 2, ly - fs, lx + w + 2, ly + 4]
        const hit = placed.some(
          (o) => box[0] < o[2] && box[2] > o[0] && box[1] < o[3] && box[3] > o[1],
        )
        if (selected || !hit) {
          placed.push(box)
          pin.label = { x: lx, y: ly }
        }
      }
      out.push(pin)
    }
    return out.reverse()
  })

  return { areaLabels, pins }
}
