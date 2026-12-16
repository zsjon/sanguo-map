import geoJson from './geo.json'
import type { LonLat, MapGeometry, Point } from '@/types/map'

// scripts/geo/build_geo.py 로 생성한 지도 기하 데이터
export const GEO = geoJson as MapGeometry

const { lon0, lat1, scale, cosLat } = GEO.projection

export const project = ([lon, lat]: LonLat): Point => [
  (lon - lon0) * cosLat * scale,
  (lat1 - lat) * scale,
]
