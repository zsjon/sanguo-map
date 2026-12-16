import { computed, type Ref } from 'vue'
import { CAMPAIGNS } from '@/data/campaigns'
import { PEOPLE, PERSON_BY_ID } from '@/data/people'
import { PLACE_BY_ID } from '@/data/places'
import { WARLORD_COLOR, WARLORD_SNAPSHOT_BY_YEAR } from '@/data/warlords'
import { getAllegianceAt } from '@/utils/person'
import type { AllegianceId } from '@/types/person'
import type { WarlordYear } from '@/types/warlord'

const AREA_NOTE: Partial<Record<AllegianceId, { name: string; note: string }>> = {
  han: { name: '조정의 지방관', note: '조정이 임명한 자사·태수나 작은 군벌이 버티던 곳이에요.' },
  none: { name: '주인 없는 땅', note: '전란으로 폐허가 되었거나 이민족과 도적이 오가던 곳이에요.' },
}

export function useWarlordDetail(year: Ref<WarlordYear>, faction: Ref<AllegianceId | null>) {
  const snapshot = computed(() => WARLORD_SNAPSHOT_BY_YEAR[year.value])
  const color = (id: AllegianceId) => WARLORD_COLOR[id] ?? '#888'

  const detail = computed(() => {
    const id = faction.value
    if (!id) return undefined
    const ruler = snapshot.value.rulers.find((r) => r.faction === id)
    const area = AREA_NOTE[id]
    const leader = ruler?.person ? PERSON_BY_ID.get(ruler.person) : undefined
    const members =
      id === 'han' || id === 'none'
        ? []
        : PEOPLE.filter((p) => p !== leader && getAllegianceAt(p, year.value) === id)
    const campaigns = CAMPAIGNS.filter(
      (c) =>
        c.year >= year.value - 2 &&
        c.year <= year.value + 3 &&
        c.sides.some((s) => s.faction === id),
    )
    return {
      id,
      color: color(id),
      name: ruler?.name ?? area?.name ?? id,
      note: ruler?.note ?? area?.note ?? '',
      leader,
      capital: ruler?.capital ? PLACE_BY_ID.get(ruler.capital) : undefined,
      members,
      campaigns,
    }
  })

  return { snapshot, detail, color }
}
