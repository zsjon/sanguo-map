import { computed, nextTick, watch, type Ref } from 'vue'
import { useRoute, useRouter, type LocationQuery } from 'vue-router'
import { ALLEGIANCE_BY_ID } from '@/data/allegiances'
import { PERSON_BY_ID } from '@/data/people'
import { PLACE_BY_ID } from '@/data/places'
import { WARLORD_YEARS } from '@/data/warlords'
import { TIMELINE_END, TIMELINE_START } from '@/composables/map/useTimeline'
import type { MapMode } from '@/types/map'
import type { AllegianceId } from '@/types/person'
import type { WarlordYear } from '@/types/warlord'

const MODES: MapMode[] = ['han', 'threeKingdoms', 'warlords', 'timeline']
const DEFAULT_PLACE = 'luoyang'

interface MapUrlState {
  mode: Ref<MapMode>
  warlordYear: Ref<WarlordYear>
  timelineYear: Ref<number>
  selectedPlaceId: Ref<string | null>
  selectedPersonId: Ref<string | null>
  selectedWarlord: Ref<AllegianceId | null>
  selectPlace: (id: string) => void
  selectPerson: (id: string) => void
  selectWarlord: (id: AllegianceId | null) => void
}

type Focus = { kind: 'place' | 'person'; id: string }

const one = (v: LocationQuery[string] | undefined) => (Array.isArray(v) ? v[0] : v) ?? undefined
const sameQuery = (a: Record<string, string>, b: LocationQuery) =>
  Object.keys(a).length === Object.keys(b).length &&
  Object.entries(a).every(([k, v]) => one(b[k]) === v)

/** 지도 상태를 주소의 query와 맞춰, 주소만으로 같은 화면을 다시 열 수 있게 한다 */
export const useMapUrlSync = (state: MapUrlState, focus: (target: Focus) => void) => {
  const route = useRoute()
  const router = useRouter()
  const isMap = computed(() => route.name === 'map')

  const query = computed(() => {
    const q: Record<string, string> = {}
    const mode = state.mode.value
    if (mode !== 'han') q.mode = mode
    if (mode === 'warlords') q.year = String(state.warlordYear.value)
    if (mode === 'timeline') q.year = String(state.timelineYear.value)
    if (state.selectedPersonId.value) q.person = state.selectedPersonId.value
    else if (state.selectedPlaceId.value && state.selectedPlaceId.value !== DEFAULT_PLACE)
      q.place = state.selectedPlaceId.value
    else if (state.selectedWarlord.value) q.faction = state.selectedWarlord.value
    return q
  })

  let initial = true
  const apply = async (q: LocationQuery) => {
    const mode = one(q.mode) as MapMode | undefined
    state.mode.value = mode && MODES.includes(mode) ? mode : 'han'
    const year = Number(one(q.year))
    if (state.mode.value === 'warlords' && WARLORD_YEARS.includes(year))
      state.warlordYear.value = year
    if (state.mode.value === 'timeline' && year >= TIMELINE_START && year <= TIMELINE_END)
      state.timelineYear.value = year
    // 모드를 바꾸면 선택이 개요로 돌아가므로, 그 뒤에 선택을 되살린다
    await nextTick()

    const person = one(q.person)
    const place = one(q.place)
    const faction = one(q.faction)
    let target: Focus | null = null
    if (person && PERSON_BY_ID.has(person)) {
      state.selectPerson(person)
      target = { kind: 'person', id: person }
    } else if (place && PLACE_BY_ID.has(place)) {
      state.selectPlace(place)
      target = { kind: 'place', id: place }
    } else if (faction && faction in ALLEGIANCE_BY_ID) {
      state.selectWarlord(faction as AllegianceId)
    } else if (state.mode.value !== 'warlords' && state.mode.value !== 'timeline') {
      state.selectPlace(DEFAULT_PLACE)
    }
    if (target) {
      const t = target
      // 처음 열 때는 지도 크기가 잡힌 뒤에 이동해야 한다
      if (initial) setTimeout(() => focus(t), 150)
      else focus(t)
    }
    initial = false
  }

  // 뒤로 가기나 직접 연 주소처럼 바깥에서 주소가 바뀌면 상태를 맞춘다
  watch(
    () => [route.name, route.query] as const,
    ([name, q]) => {
      if (name !== 'map') return
      if (initial || !sameQuery(query.value, q)) apply(q)
    },
    { immediate: true },
  )

  // 상태가 바뀌면 주소를 바꾼다. 기록이 쌓이지 않게 replace를 쓴다
  watch([query, isMap], ([q, map]) => {
    if (!map || initial) return
    if (!sameQuery(q, route.query)) router.replace({ query: q })
  })
}
