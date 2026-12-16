import type { CampaignEventKind, MoveKind } from '@/types/campaign'
import type { LonLat } from '@/types/map'

export interface JourneyStop {
  year: number
  /** 지명 id 또는 좌표 (좌표면 label 필요) */
  place: string | LonLat
  label?: string
  title: string
  note: string
  /** 이 지점으로 오는 이동의 종류 (기본: 진군) */
  kind?: MoveKind
  event?: CampaignEventKind
  /** 이 지점과 이어지는 전투 기록 */
  campaign?: string
  /** 함께한 인물 */
  with?: string[]
}
