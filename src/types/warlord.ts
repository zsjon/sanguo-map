import type { LonLat, Point } from '@/types/map'
import type { AllegianceId } from '@/types/person'

/** 세력도가 있는 시점 (geo_data.py 의 WARLORD_YEARS) */
export type WarlordYear = number

export interface WarlordRuler {
  faction: AllegianceId
  /** 지도에 쓰는 이름 */
  name: string
  person?: string
  capital?: string
  /** 자동 위치가 어색할 때 라벨 자리 */
  labelAt?: LonLat
  note: string
}

export interface WarlordSnapshot {
  year: WarlordYear
  title: string
  summary: string
  rulers: WarlordRuler[]
}

/** scripts/geo/build_geo.py 가 만든 시점별 영역 (투영 좌표 path)과 라벨 위치 */
export type WarlordGeo = Record<
  string,
  { areas: Partial<Record<AllegianceId, string>>; labels: Partial<Record<AllegianceId, Point>> }
>
