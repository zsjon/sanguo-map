import { computed, type Ref } from 'vue'
import { project } from '@/data/geo'
import { PEOPLE } from '@/data/people'
import { PLACE_BY_ID } from '@/data/places'
import { ALLEGIANCE_BY_ID } from '@/data/allegiances'
import { getAllegianceAt, isAliveIn } from '@/utils/person'
import type { Person } from '@/types/person'
import type { ViewState } from '@/composables/map/useMapLabels'

export interface PersonPin {
  person: Person
  x: number
  y: number
  color: string
  selected: boolean
  showLabel: boolean
}

export interface PeopleCluster {
  placeId: string
  x: number
  y: number
  count: number
}

// 맞춤 배율 대비 이 배율부터 인물을 한 명씩 펼쳐 보여준다
const SPREAD_ZOOM = 2.2
const CLUSTER_ZOOM = 1.4
const LABEL_ZOOM = 4.5
const GAP = 15

const GROUPS = (() => {
  const map = new Map<string, Person[]>()
  for (const person of PEOPLE) {
    if (!PLACE_BY_ID.has(person.base)) continue
    map.set(person.base, [...(map.get(person.base) ?? []), person])
  }
  return [...map.entries()].map(([placeId, people]) => ({
    placeId,
    p: project(PLACE_BY_ID.get(placeId)!.coord),
    people,
  }))
})()

const COLOR = new Map(PEOPLE.map((p) => [p.id, ALLEGIANCE_BY_ID[p.faction].color]))

export function usePeoplePins(
  view: ViewState,
  fitK: Ref<number>,
  show: Ref<boolean>,
  selectedPersonId: Ref<string | null>,
  /** 연표 모드에서는 그 해에 살아 있는 인물만 그 해 소속 색으로 보여준다 */
  year?: Ref<number | null>,
) {
  const layout = computed(() => {
    const pins: PersonPin[] = []
    const clusters: PeopleCluster[] = []
    if (!show.value && !selectedPersonId.value) return { pins, clusters }
    const rel = view.k / fitK.value
    const spread = rel >= SPREAD_ZOOM
    // 충분히 확대하면 한 줄에 한 명씩 이름과 함께 세로로 늘어놓는다
    const listed = rel >= LABEL_ZOOM
    const perRow = listed ? 1 : 6
    const gap = listed ? 17 : GAP

    const yr = year?.value ?? null
    for (const group of GROUPS) {
      const g =
        yr === null ? group : { ...group, people: group.people.filter((p) => isAliveIn(p, yr)) }
      if (!g.people.length) continue
      const x = g.p[0] * view.k + view.tx
      const y = g.p[1] * view.k + view.ty
      const hasSelected = g.people.some((p) => p.id === selectedPersonId.value)
      if (!show.value && !hasSelected) continue
      if (!spread && show.value && rel >= CLUSTER_ZOOM)
        clusters.push({ placeId: g.placeId, x: x + 11, y: y - 11, count: g.people.length })
      if (!spread && !hasSelected) continue

      // 거점 아래쪽에 줄지어 배치해 지명 라벨과 겹치지 않게 한다
      const rows = Math.ceil(g.people.length / perRow)
      g.people.forEach((person, i) => {
        const selected = person.id === selectedPersonId.value
        if (!spread && !selected) return
        const row = Math.floor(i / perRow)
        const inRow = row === rows - 1 ? g.people.length - row * perRow : perRow
        const col = i % perRow
        pins.push({
          person,
          x: spread ? x + (col - (inRow - 1) / 2) * gap : x,
          y: spread ? y + 18 + row * gap : y + 18,
          color:
            yr === null
              ? COLOR.get(person.id)!
              : ALLEGIANCE_BY_ID[getAllegianceAt(person, yr) ?? person.faction].color,
          selected,
          showLabel: selected || listed,
        })
      })
    }
    pins.sort((a, b) => Number(a.selected) - Number(b.selected))
    return { pins, clusters }
  })

  return {
    personPins: computed(() => layout.value.pins),
    clusters: computed(() => layout.value.clusters),
  }
}
