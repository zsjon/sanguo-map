import { CAMPAIGNS } from '@/data/campaigns'
import type { Campaign, RoutePoint } from '@/types/campaign'
import type { LonLat, Place } from '@/types/map'

export type PlaceRole = 'main' | 'event' | 'route'

export interface PlaceCampaign {
  campaign: Campaign
  role: PlaceRole
  /** 이 장소가 처음 등장하는 단계 (0부터) */
  stepIndex: number
  /** 이 장소에서 일어난 첫 사건 */
  eventLabel?: string
}

// 좌표로 적힌 지점도 이 거리(경위도) 안이면 같은 장소로 본다
const NEAR_DEG = 0.25

const isAt = (point: RoutePoint, place: Place) => {
  if (typeof point === 'string') return point === place.id
  const [lon, lat] = point as LonLat
  return Math.hypot(lon - place.coord[0], lat - place.coord[1]) <= NEAR_DEG
}

export const campaignsAtPlace = (place: Place): PlaceCampaign[] =>
  CAMPAIGNS.flatMap((campaign) => {
    let eventStep = -1
    let eventLabel: string | undefined
    let routeStep = -1
    campaign.steps.forEach((step, i) => {
      const event = step.events.find((e) => isAt(e.place, place))
      if (event && eventStep < 0) {
        eventStep = i
        eventLabel = event.label
      }
      if (routeStep < 0 && step.moves.some((m) => m.route.some((p) => isAt(p, place)))) {
        routeStep = i
      }
    })
    const isMain = campaign.place === place.id
    if (!isMain && eventStep < 0 && routeStep < 0) return []
    const role: PlaceRole = isMain ? 'main' : eventStep >= 0 ? 'event' : 'route'
    // 주 무대인 전투는 처음부터 보여 준다
    if (isMain) return [{ campaign, role, stepIndex: 0 }]
    const stepIndex = eventStep >= 0 ? eventStep : routeStep
    return [{ campaign, role, stepIndex, eventLabel }]
  })
