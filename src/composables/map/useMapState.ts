import { computed, ref, watch } from 'vue'
import { PERSON_BY_ID } from '@/data/people'
import { PLACE_BY_ID } from '@/data/places'
import type { MapMode, PlaceKind } from '@/types/map'
import type { AllegianceId } from '@/types/person'
import type { WarlordYear } from '@/types/warlord'

export type Selection = { kind: 'place' | 'person' | 'warlord'; id: string }

export function useMapState() {
  const mode = ref<MapMode>('han')
  const selection = ref<Selection | null>({ kind: 'place', id: 'luoyang' })
  const visibleKinds = ref<Record<PlaceKind, boolean>>({ capital: true, city: true, battle: true })
  const showPeople = ref(false)
  const warlordYear = ref<WarlordYear>(199)
  const timelineYear = ref(184)

  const selectedPlaceId = computed(() =>
    selection.value?.kind === 'place' ? selection.value.id : null,
  )
  const selectedPersonId = computed(() =>
    selection.value?.kind === 'person' ? selection.value.id : null,
  )
  const isWarlordSelection = computed(() => selection.value?.kind === 'warlord')
  const selectedWarlord = computed(() =>
    selection.value?.kind === 'warlord' && selection.value.id
      ? (selection.value.id as AllegianceId)
      : null,
  )
  const selectedPlace = computed(() =>
    selectedPlaceId.value ? PLACE_BY_ID.get(selectedPlaceId.value) : undefined,
  )
  const selectedPerson = computed(() =>
    selectedPersonId.value ? PERSON_BY_ID.get(selectedPersonId.value) : undefined,
  )

  const selectPlace = (id: string) => {
    selection.value = { kind: 'place', id }
  }
  const selectWarlord = (id: AllegianceId | null) => {
    selection.value = { kind: 'warlord', id: id ?? '' }
  }
  // 군웅할거 모드로 바꾸면 우측에 그 시점의 개요를 띄운다
  watch(mode, (m) => {
    if (m === 'warlords' || m === 'timeline') selection.value = { kind: 'warlord', id: '' }
    else if (selection.value?.kind === 'warlord') selection.value = null
  })
  watch(warlordYear, () => {
    if (selection.value?.kind === 'warlord') selection.value = { kind: 'warlord', id: '' }
  })

  const selectPerson = (id: string) => {
    selection.value = { kind: 'person', id }
    showPeople.value = true
  }

  return {
    mode,
    visibleKinds,
    showPeople,
    warlordYear,
    timelineYear,
    isWarlordSelection,
    selectedWarlord,
    selectWarlord,
    selectedPlaceId,
    selectedPersonId,
    selectedPlace,
    selectedPerson,
    selectPlace,
    selectPerson,
  }
}
