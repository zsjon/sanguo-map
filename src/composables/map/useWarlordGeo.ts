import { shallowRef, watch, type Ref } from 'vue'
import type { MapMode } from '@/types/map'
import type { WarlordGeo } from '@/types/warlord'

// 군웅할거 모드를 처음 열 때만 영역 데이터를 불러온다
export function useWarlordGeo(mode: Ref<MapMode>) {
  const geo = shallowRef<WarlordGeo | null>(null)
  watch(
    mode,
    async (m) => {
      if ((m !== 'warlords' && m !== 'timeline') || geo.value) return
      geo.value = (await import('@/data/warlords-geo.json')).default as unknown as WarlordGeo
    },
    { immediate: true },
  )
  return geo
}
