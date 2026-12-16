import { computed, ref, watch, type Ref } from 'vue'
import { PERSON_BY_ID } from '@/data/people'
import {
  RELATION_KIND_META,
  RELATION_KIND_ORDER,
  groupRelationsByPerson,
  relationsOf,
  type PersonRelation,
} from '@/utils/relation'
import type { Person } from '@/types/person'
import type { RelationKind } from '@/types/relation'

export const GRAPH_SIZE = 640
const C = GRAPH_SIZE / 2
const SINGLE_RING_MAX = 16
// 관계가 이보다 많으면 처음엔 주종 관계를 접어서 보여준다
const CROWDED = 28

const defaultHidden = (id: string) =>
  new Set<RelationKind>(groupRelationsByPerson(relationsOf(id)).length > CROWDED ? ['lord'] : [])

export interface GraphNode {
  person: Person
  relations: PersonRelation[]
  kind: RelationKind
  color: string
  x: number
  y: number
  nameX: number
  nameY: number
  relY: number
  anchor: 'start' | 'middle' | 'end'
}

export const useRelationGraph = (startId: Ref<string>) => {
  const centerId = ref(startId.value)
  const history = ref<string[]>([])
  const hiddenKinds = ref(defaultHidden(startId.value))
  const focusedId = ref<string | null>(null)

  watch(startId, (id) => {
    centerId.value = id
    history.value = []
    focusedId.value = null
    hiddenKinds.value = defaultHidden(id)
  })

  const center = computed(() => PERSON_BY_ID.get(centerId.value))
  const all = computed(() => relationsOf(centerId.value))

  const kindCounts = computed(() =>
    RELATION_KIND_ORDER.map((kind) => ({
      kind,
      ...RELATION_KIND_META[kind],
      count: all.value.filter((r) => r.kind === kind).length,
      hidden: hiddenKinds.value.has(kind),
    })).filter((k) => k.count > 0),
  )

  const nodes = computed<GraphNode[]>(() => {
    const visible = all.value.filter((r) => !hiddenKinds.value.has(r.kind))
    const groups = groupRelationsByPerson(visible)
    const n = groups.length
    const twoRings = n > SINGLE_RING_MAX
    const radii = twoRings ? [190, 278] : [230]
    return groups.map((g, i) => {
      const angle = -Math.PI / 2 + (i / Math.max(n, 1)) * Math.PI * 2
      const inner = twoRings && i % 2 === 0
      const r = radii[inner ? 0 : twoRings ? 1 : 0]!
      const kind = g.relations[0]!.kind
      const y = C + Math.sin(angle) * r
      // 이름은 바깥 고리는 바깥쪽, 안쪽 고리는 중심 쪽에 달아 서로 겹치지 않게 한다
      const sign = inner ? -1 : 1
      const ux = Math.cos(angle) * sign
      const uy = Math.sin(angle) * sign
      const lx = C + Math.cos(angle) * r + ux * 30
      const ly = y + uy * 30
      const side = Math.abs(ux) >= 0.45
      const nameY = side ? ly - 1 : uy < 0 ? ly - 2 : ly + 10
      return {
        person: g.other,
        relations: g.relations,
        kind,
        color: RELATION_KIND_META[kind].color,
        x: C + Math.cos(angle) * r,
        y,
        nameX: lx,
        nameY,
        relY: side || uy >= 0 ? nameY + 14 : nameY - 14,
        anchor: side ? (ux > 0 ? 'start' : 'end') : 'middle',
      }
    })
  })

  const focused = computed(() => nodes.value.find((n) => n.person.id === focusedId.value))

  const recenter = (id: string) => {
    if (id === centerId.value) return
    history.value.push(centerId.value)
    centerId.value = id
    focusedId.value = null
    hiddenKinds.value = defaultHidden(id)
  }

  const back = () => {
    const prev = history.value.pop()
    if (prev) {
      centerId.value = prev
      focusedId.value = null
      hiddenKinds.value = defaultHidden(prev)
    }
  }

  const toggleKind = (kind: RelationKind) => {
    const next = new Set(hiddenKinds.value)
    if (next.has(kind)) next.delete(kind)
    else next.add(kind)
    hiddenKinds.value = next
  }

  const focus = (id: string | null) => {
    focusedId.value = id
  }

  return {
    centerId,
    center,
    canGoBack: computed(() => history.value.length > 0),
    kindCounts,
    nodes,
    focused,
    recenter,
    back,
    toggleKind,
    focus,
  }
}
