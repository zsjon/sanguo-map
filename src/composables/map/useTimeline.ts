import { computed, onBeforeUnmount, ref, watch, type Ref } from 'vue'
import { CAMPAIGNS } from '@/data/campaigns'
import { PEOPLE } from '@/data/people'
import { eraYearAt, snapshotAt } from '@/data/warlords'
import { campaignSpan } from '@/utils/campaign-span'

export const TIMELINE_START = 184
export const TIMELINE_END = 280
const MS_PER_YEAR = 1200

export function useTimeline(year: Ref<number>) {
  const playing = ref(false)
  let timer: ReturnType<typeof setInterval> | undefined

  const stop = () => {
    playing.value = false
    clearInterval(timer)
  }
  const togglePlay = () => {
    if (playing.value) return stop()
    if (year.value >= TIMELINE_END) year.value = TIMELINE_START
    playing.value = true
    timer = setInterval(() => {
      if (year.value >= TIMELINE_END) stop()
      else year.value += 1
    }, MS_PER_YEAR)
  }
  const step = (delta: number) => {
    year.value = Math.min(TIMELINE_END, Math.max(TIMELINE_START, year.value + delta))
  }
  onBeforeUnmount(stop)

  const eraYear = computed(() => eraYearAt(year.value))
  const snapshot = computed(() => snapshotAt(year.value))
  const campaigns = computed(() =>
    CAMPAIGNS.filter((c) => {
      const [from, to] = campaignSpan(c)
      return from <= year.value && year.value <= to
    }),
  )
  const deaths = computed(() => PEOPLE.filter((p) => p.died === year.value))

  watch(year, (y) => {
    if (y < TIMELINE_START || y > TIMELINE_END)
      year.value = Math.min(TIMELINE_END, Math.max(TIMELINE_START, y))
  })

  return { playing, togglePlay, stop, step, eraYear, snapshot, campaigns, deaths }
}
