export type ProvinceId =
  | 'sili'
  | 'yu'
  | 'ji'
  | 'yan'
  | 'xu'
  | 'qing'
  | 'jing'
  | 'yang'
  | 'yi'
  | 'liang'
  | 'bing'
  | 'you'
  | 'jiao'

export type FactionId = 'wei' | 'shu' | 'wu' | 'gs'

export type PlaceKind = 'capital' | 'city' | 'battle'

export type MapMode = 'han' | 'threeKingdoms' | 'warlords' | 'timeline'

export type LonLat = [lon: number, lat: number]
export type Point = [x: number, y: number]

export interface Place {
  id: string
  ko: string
  hanja: string
  coord: LonLat
  kind: PlaceKind
  province: ProvinceId
  note: string
  labelSide: 'left' | 'right'
}

export interface AreaLabel {
  ko: string
  hanja: string
  coord: LonLat
  rotate?: number
}

export interface Province extends AreaLabel {
  id: ProvinceId
  color: string
}

export interface Faction extends AreaLabel {
  id: FactionId
  color: string
}

export interface MapGeometry {
  projection: { lon0: number; lat1: number; scale: number; cosLat: number }
  width: number
  height: number
  land: string
  lakes: string
  han: string
  rivers: { major: string; medium: string; minor: string }
  provinces: Record<ProvinceId, string>
  factions222: Record<FactionId, string>
}
