import { computed, onBeforeUnmount, onMounted, ref, watch, type Ref } from 'vue'
import type { ProvinceId } from '@/types/map'
import type { AllegianceId } from '@/types/person'
import type { Campaign } from '@/types/campaign'

const DRAW_MS_PER_ORDER = 1300
const HOLD_MS = 4200

export const stepOrders = (step: Campaign['steps'][number]) =>
  Math.max(0, ...step.moves.map((m) => m.order ?? 0), ...step.events.map((e) => e.order ?? 0)) + 1

export function useCampaignPlayer(
  campaign: Ref<Campaign | undefined>,
  startStep: () => number = () => 0,
) {
  const stepIndex = ref(startStep())
  /** 현재 단계 그리기 진행도 0~1 */
  const progress = ref(0)
  const playing = ref(false)
  const speed = ref(1)

  const steps = computed(() => campaign.value?.steps ?? [])
  const step = computed(() => steps.value[stepIndex.value])
  const isLast = computed(() => stepIndex.value >= steps.value.length - 1)

  const territory = computed(() => {
    const acc: Partial<Record<ProvinceId, AllegianceId>> = {}
    steps.value.slice(0, stepIndex.value + 1).forEach((s) => Object.assign(acc, s.territory))
    return acc
  })

  let frame = 0
  let holdTimer: ReturnType<typeof setTimeout> | undefined

  const stop = () => {
    cancelAnimationFrame(frame)
    clearTimeout(holdTimer)
  }

  const scheduleNext = () => {
    clearTimeout(holdTimer)
    if (!playing.value) return
    if (isLast.value) {
      playing.value = false
      return
    }
    holdTimer = setTimeout(() => goTo(stepIndex.value + 1), HOLD_MS / speed.value)
  }

  const animate = () => {
    stop()
    if (!step.value) return
    const duration = (DRAW_MS_PER_ORDER * stepOrders(step.value)) / speed.value
    const start = performance.now() - progress.value * duration
    const tick = (now: number) => {
      progress.value = Math.min(1, (now - start) / duration)
      if (progress.value < 1) frame = requestAnimationFrame(tick)
      else scheduleNext()
    }
    frame = requestAnimationFrame(tick)
  }

  const goTo = (i: number) => {
    stepIndex.value = Math.min(Math.max(0, i), steps.value.length - 1)
    progress.value = 0
    animate()
  }

  const next = () => goTo(stepIndex.value + 1)
  const prev = () => goTo(stepIndex.value - 1)

  const pause = () => {
    playing.value = false
    clearTimeout(holdTimer)
  }

  const togglePlay = () => {
    playing.value = !playing.value
    if (!playing.value) {
      clearTimeout(holdTimer)
      return
    }
    if (isLast.value && progress.value >= 1) goTo(0)
    else if (progress.value >= 1) scheduleNext()
  }

  watch(speed, () => {
    if (progress.value < 1) animate()
  })
  watch(campaign, () => {
    playing.value = false
    if (campaign.value) goTo(startStep())
    else stop()
  })

  const onKey = (e: KeyboardEvent) => {
    if ((e.target as HTMLElement).closest('input, textarea, [contenteditable]')) return
    if (e.key === 'ArrowRight') next()
    else if (e.key === 'ArrowLeft') prev()
    else if (e.key === ' ') {
      e.preventDefault()
      togglePlay()
    } else return
  }

  onMounted(() => {
    window.addEventListener('keydown', onKey)
    animate()
  })
  onBeforeUnmount(() => {
    stop()
    window.removeEventListener('keydown', onKey)
  })

  return {
    stepIndex,
    step,
    steps,
    progress,
    playing,
    speed,
    territory,
    isLast,
    goTo,
    next,
    prev,
    togglePlay,
    pause,
  }
}
