import { computed, ref } from 'vue'
import { PERSON_BY_ID } from '@/data/people'
import { PLACE_BY_ID } from '@/data/places'
import type { MapMode, PlaceKind } from '@/types/map'

export type Selection = { kind: 'place' | 'person'; id: string }

export function useMapState() {
  const mode = ref<MapMode>('han')
  const selection = ref<Selection | null>({ kind: 'place', id: 'luoyang' })
  const visibleKinds = ref<Record<PlaceKind, boolean>>({ capital: true, city: true, battle: true })
  const showPeople = ref(true)

  const selectedPlaceId = computed(() =>
    selection.value?.kind === 'place' ? selection.value.id : null,
  )
  const selectedPersonId = computed(() =>
    selection.value?.kind === 'person' ? selection.value.id : null,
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
  const selectPerson = (id: string) => {
    selection.value = { kind: 'person', id }
    showPeople.value = true
  }

  return {
    mode,
    visibleKinds,
    showPeople,
    selectedPlaceId,
    selectedPersonId,
    selectedPlace,
    selectedPerson,
    selectPlace,
    selectPerson,
  }
}
