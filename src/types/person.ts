export type AllegianceId =
  | 'han'
  | 'huangjin'
  | 'dongzhuo'
  | 'yuanshao'
  | 'yuanshu'
  | 'lubu'
  | 'gongsunzan'
  | 'taoqian'
  | 'liubiao'
  | 'liuzhang'
  | 'zhanglu'
  | 'xiliang'
  | 'zhangxiu'
  | 'wei'
  | 'shu'
  | 'wu'
  | 'jin'
  | 'liaodong'
  | 'nanman'
  | 'none'

export type PersonRole = 'ruler' | 'general' | 'strategist' | 'official' | 'other'

export interface Allegiance {
  id: AllegianceId
  ko: string
  color: string
}

/** 소속 기간. from/to를 모르면 비워 둔다 */
export interface AllegiancePeriod {
  id: AllegianceId
  from?: number
  to?: number
}

export interface Person {
  id: string
  ko: string
  hanja: string
  /** 자(字) */
  courtesy?: { ko: string; hanja: string }
  born?: number
  died?: number
  /** 본관·출신지 (후한 군·현 기준) */
  origin?: string
  role: PersonRole
  /** 지도에 표시할 대표 거점 (places.ts의 id) */
  base: string
  /** 대표 세력. 지도·목록의 색과 분류에 쓴다 */
  faction: AllegianceId
  allegiances: AllegiancePeriod[]
  /** 삼국지연의 기준 한두 문장 소개 */
  bio: string
  /** 연의에서 만들어진 인물 */
  fictional?: boolean
}
