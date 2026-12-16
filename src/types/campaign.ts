import type { LonLat, ProvinceId } from '@/types/map'
import type { AllegianceId } from '@/types/person'

/** advance 진군 · raid 기습/우회 · feint 양동 · supply 보급 · retreat 퇴각 */
export type MoveKind = 'advance' | 'raid' | 'feint' | 'supply' | 'retreat'

/** battle 전투 · siege 포위 · surrender 투항 · fall 함락 · death 죽음 · info 기타 */
export type CampaignEventKind = 'battle' | 'siege' | 'surrender' | 'fall' | 'death' | 'info'

/** 지명 id 또는 경유 좌표 */
export type RoutePoint = string | LonLat

export interface CampaignMove {
  faction: AllegianceId
  route: RoutePoint[]
  kind: MoveKind
  label?: string
  commanders?: string[]
  /** 병력 규모 1~3, 화살표 굵기 */
  size?: 1 | 2 | 3
  /** 같은 단계 안에서 그려지는 순서. 같은 값끼리는 동시에 그려진다 */
  order?: number
}

export interface CampaignEvent {
  place: RoutePoint
  kind: CampaignEventKind
  label: string
  faction?: AllegianceId
  order?: number
}

export interface NovelHistoryNote {
  topic: string
  novel: string
  history: string
}

export interface CampaignStep {
  date: string
  title: string
  /** 연의 회차 */
  chapter?: string
  summary: string
  moves: CampaignMove[]
  events: CampaignEvent[]
  /** 이 단계가 끝난 뒤의 주별 지배 세력. 적지 않은 주는 이전 단계를 따른다 */
  territory?: Partial<Record<ProvinceId, AllegianceId>>
  people?: string[]
  notes?: NovelHistoryNote[]
  /** 행적 재생에서 이 단계와 이어지는 전투 기록 */
  campaignId?: string
}

export interface Campaign {
  id: string
  ko: string
  hanja: string
  period: string
  /** 목록 정렬용 시작 연도 */
  year: number
  /** 연의 회차 */
  chapters: string
  /** 목록과 지도에 표시할 대표 지명 */
  place: string
  summary: string
  sides: { faction: AllegianceId; label: string }[]
  /** 당시 물길이 지금과 크게 다를 때 함께 그린다 */
  ancientRivers?: { label: string; coords: LonLat[] }[]
  /** 인물 행적이면 그 인물 id */
  journeyOf?: string
  steps: CampaignStep[]
}
