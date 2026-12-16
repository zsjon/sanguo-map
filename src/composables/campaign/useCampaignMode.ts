import { computed, onMounted, watch, type Ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CAMPAIGN_BY_ID } from '@/data/campaigns'
import { PERSON_BY_ID } from '@/data/people'
import { buildJourney } from '@/utils/journey'
import { useCampaignOverlay } from '@/composables/campaign/useCampaignOverlay'
import { useCampaignPlayer } from '@/composables/campaign/useCampaignPlayer'
import type { ViewState } from '@/composables/map/useMapLabels'
import type { Point } from '@/types/map'

interface CanvasHandle {
  view: ViewState
  fitBounds: (points: Point[], inset?: { top?: number; bottom?: number }) => void
}

// 아래쪽 재생 막대가 가리는 높이
const TIMELINE_INSET = 120

export function useCampaignMode(canvas: Ref<CanvasHandle | null>) {
  const route = useRoute()
  const router = useRouter()

  const campaign = computed(() => {
    const id = String(route.params.id)
    if (route.name === 'campaign') return CAMPAIGN_BY_ID.get(id)
    if (route.name === 'journey') {
      const person = PERSON_BY_ID.get(id)
      return person && buildJourney(person)
    }
    return undefined
  })
  const startStep = () => Math.max(0, Number(route.query.step ?? 1) - 1) || 0
  const player = useCampaignPlayer(campaign, startStep)

  const view = computed<ViewState>(() => canvas.value?.view ?? { k: 1, tx: 0, ty: 0 })
  const overlay = useCampaignOverlay(view, campaign, player.stepIndex, player.progress)

  const frameStep = () =>
    setTimeout(
      () => canvas.value?.fitBounds(overlay.stepBounds.value, { top: 16, bottom: TIMELINE_INSET }),
      60,
    )

  watch([campaign, player.stepIndex], () => {
    if (!campaign.value) return
    frameStep()
    const step = String(player.stepIndex.value + 1)
    if (route.query.step !== step) router.replace({ query: { ...route.query, step } })
  })
  onMounted(() => {
    if (campaign.value) frameStep()
  })

  return { campaign, ...player, ...overlay }
}
