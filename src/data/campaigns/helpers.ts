import type {
  CampaignEvent,
  CampaignEventKind,
  CampaignMove,
  MoveKind,
  NovelHistoryNote,
  RoutePoint,
} from '@/types/campaign'
import type { ProvinceId } from '@/types/map'
import type { AllegianceId } from '@/types/person'

type MoveOptions = Pick<CampaignMove, 'commanders' | 'size' | 'order'>

export const mv = (
  faction: AllegianceId,
  route: RoutePoint[],
  kind: MoveKind,
  label: string,
  options: MoveOptions = {},
): CampaignMove => ({ faction, route, kind, label, ...options })

export const ev = (
  place: RoutePoint,
  kind: CampaignEventKind,
  label: string,
  faction?: AllegianceId,
  order?: number,
): CampaignEvent => ({ place, kind, label, faction, order })

export const note = (topic: string, novel: string, history: string): NovelHistoryNote => ({
  topic,
  novel,
  history,
})

type Territory = Record<ProvinceId, AllegianceId>

const NORTH: ProvinceId[] = ['sili', 'yu', 'ji', 'yan', 'xu', 'qing', 'you', 'bing', 'liang']
const north = (id: AllegianceId) => Object.fromEntries(NORTH.map((p) => [p, id]))

/** 적벽 직전: 형주는 유종의 항복으로 조조에게 넘어갔다 */
export const T_208 = {
  ...north('wei'),
  liang: 'xiliang',
  jing: 'wei',
  yang: 'wu',
  yi: 'liuzhang',
  jiao: 'none',
} as Territory

/** 유비가 형주 남부를 얻고 익주로 들어가기 직전 */
export const T_211 = { ...T_208, jing: 'shu', jiao: 'wu' } as Territory

/** 유비의 익주 차지 뒤, 관우가 형주를 지키던 때 */
export const T_215 = {
  ...north('wei'),
  jing: 'shu',
  yang: 'wu',
  yi: 'shu',
  jiao: 'wu',
} as Territory

/** 관우가 죽고 형주가 오로 넘어간 뒤의 삼국 정립 */
export const T_220 = { ...T_215, jing: 'wu' } as Territory

/** 진(晉) 건국 뒤 오만 남은 때 */
export const T_265 = { ...north('jin'), yi: 'jin', jing: 'wu', yang: 'wu', jiao: 'wu' } as Territory
