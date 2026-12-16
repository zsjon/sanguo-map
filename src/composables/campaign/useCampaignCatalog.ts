import { computed } from 'vue'
import { CAMPAIGNS } from '@/data/campaigns'
import type { Campaign } from '@/types/campaign'

interface Era {
  title: string
  range: string
  until: number
}

const ERAS: Era[] = [
  { title: '황건적의 난과 군웅할거', range: '184 ~ 200년', until: 200 },
  { title: '적벽대전과 천하삼분', range: '201 ~ 219년', until: 219 },
  { title: '삼국 정립과 제갈량의 북벌', range: '220 ~ 234년', until: 234 },
  { title: '사마씨의 대두와 삼국 통일', range: '235 ~ 280년', until: 280 },
]

export interface CampaignGroup extends Era {
  campaigns: Campaign[]
}

export function useCampaignCatalog() {
  const groups = computed<CampaignGroup[]>(() =>
    ERAS.map((era, i) => ({
      ...era,
      campaigns: CAMPAIGNS.filter((c) => c.year <= era.until && c.year > (ERAS[i - 1]?.until ?? 0)),
    })),
  )

  return { groups, total: CAMPAIGNS.length }
}
