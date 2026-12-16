import { computed, ref } from 'vue'
import { PLACE_BY_ID } from '@/data/places'
import type { MapMode, PlaceKind } from '@/types/map'

export function useMapState() {
  const mode = ref<MapMode>('han')
  const selectedId = ref<string | null>('luoyang')
  const visibleKinds = ref<Record<PlaceKind, boolean>>({ capital: true, city: true, battle: true })

  const selectedPlace = computed(() =>
    selectedId.value ? PLACE_BY_ID.get(selectedId.value) : undefined,
  )

  const select = (id: string) => {
    selectedId.value = id
  }

  return { mode, selectedId, visibleKinds, selectedPlace, select }
}
