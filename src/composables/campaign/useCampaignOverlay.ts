import { computed, type Ref } from 'vue'
import { ALLEGIANCE_BY_ID } from '@/data/allegiances'
import { project } from '@/data/geo'
import { PLACE_BY_ID } from '@/data/places'
import { stepOrders } from '@/composables/campaign/useCampaignPlayer'
import { sampleRoute, truncateRoute } from '@/utils/curve'
import type { ViewState } from '@/composables/map/useMapLabels'
import type { Point } from '@/types/map'
import type { Campaign, CampaignEventKind, MoveKind, RoutePoint } from '@/types/campaign'

const DASH: Record<MoveKind, string | undefined> = {
  advance: undefined,
  raid: '12 7',
  feint: '2 7',
  supply: '5 5',
  retreat: '9 5',
}

export const EVENT_GLYPH: Record<CampaignEventKind, string> = {
  battle: '戰',
  siege: '圍',
  surrender: '降',
  fall: '陷',
  death: '卒',
  info: '記',
}

export const toWorld = (p: RoutePoint): Point => {
  if (typeof p !== 'string') return project(p)
  const place = PLACE_BY_ID.get(p)
  if (!place) throw new Error(`알 수 없는 지명: ${p}`)
  return project(place.coord)
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v))

export function useCampaignOverlay(
  view: Ref<ViewState>,
  campaign: Ref<Campaign | undefined>,
  stepIndex: Ref<number>,
  progress: Ref<number>,
) {
  const routes = computed(
    () =>
      campaign.value?.steps.map((s) => s.moves.map((m) => sampleRoute(m.route.map(toWorld)))) ?? [],
  )

  const toScreen = ([x, y]: Point): Point => [
    x * view.value.k + view.value.tx,
    y * view.value.k + view.value.ty,
  ]

  const arrows = computed(() => {
    const steps = campaign.value?.steps ?? []
    return steps.slice(0, stepIndex.value + 1).flatMap((step, si) => {
      const current = si === stepIndex.value
      const orders = stepOrders(step)
      return step.moves.flatMap((move, mi) => {
        const order = move.order ?? 0
        const local = current ? clamp01((progress.value * orders - order) * 1.15) : 1
        if (local <= 0.01) return []
        const screen = routes.value[si]![mi]!.map(toScreen)
        const { points, angle } = truncateRoute(screen, local)
        const width = [3, 5, 7][(move.size ?? 1) - 1]!
        const tip = points[points.length - 1]!
        const head = width * 1.6 + 5
        const cos = Math.cos(angle)
        const sin = Math.sin(angle)
        const corner = (back: number, side: number) =>
          `${tip[0] - cos * back - sin * side},${tip[1] - sin * back + cos * side}`
        const mid = screen[Math.floor(screen.length / 2)]!
        return [
          {
            key: `${si}-${mi}`,
            d: `M${points.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('L')}`,
            head: `${tip[0] + cos * 2},${tip[1] + sin * 2} ${corner(head, head * 0.6)} ${corner(head * 0.7, 0)} ${corner(head, -head * 0.6)}`,
            color: ALLEGIANCE_BY_ID[move.faction].color,
            width,
            dash: DASH[move.kind],
            kind: move.kind,
            past: !current,
            label:
              current && local > 0.5 && move.label
                ? { x: mid[0], y: mid[1], text: move.label }
                : null,
          },
        ]
      })
    })
  })

  const events = computed(() => {
    const step = campaign.value?.steps[stepIndex.value]
    if (!step) return []
    const orders = stepOrders(step)
    return step.events
      .filter((e) => progress.value * orders >= (e.order ?? 0) + 0.8)
      .map((e, i) => {
        const [x, y] = toScreen(toWorld(e.place))
        return {
          key: `${stepIndex.value}-${i}`,
          x,
          y,
          glyph: EVENT_GLYPH[e.kind],
          kind: e.kind,
          label: e.label,
          color: e.faction ? ALLEGIANCE_BY_ID[e.faction].color : '#8a8a8a',
        }
      })
  })

  const ancientRivers = computed(
    () =>
      campaign.value?.ancientRivers?.map((r) => {
        const pts = sampleRoute(
          r.coords.map((c) => project(c)),
          80,
        )
        return {
          label: r.label,
          d: `M${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join('L')}`,
          labelAt: pts[Math.floor(pts.length * 0.62)]!,
        }
      }) ?? [],
  )

  const riverLabels = computed(() =>
    ancientRivers.value.map((r) => {
      const [x, y] = toScreen(r.labelAt)
      return { label: r.label, x, y }
    }),
  )

  /** 현재 단계에 등장하는 모든 좌표 (월드 좌표) */
  const stepBounds = computed(() => {
    const step = campaign.value?.steps[stepIndex.value]
    if (!step) return []
    return [
      ...step.moves.flatMap((m) => m.route.map(toWorld)),
      ...step.events.map((e) => toWorld(e.place)),
    ]
  })

  return { arrows, events, ancientRivers, riverLabels, stepBounds }
}
