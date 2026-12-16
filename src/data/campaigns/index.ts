import { EARLY_CAMPAIGNS } from '@/data/campaigns/early'
import { END_CAMPAIGNS } from '@/data/campaigns/end'
import { GUANDU } from '@/data/campaigns/guandu'
import { LATE_CAMPAIGNS } from '@/data/campaigns/late'
import { MIDDLE_CAMPAIGNS } from '@/data/campaigns/middle'
import type { Campaign } from '@/types/campaign'

export const CAMPAIGNS: Campaign[] = [
  ...EARLY_CAMPAIGNS,
  GUANDU,
  ...MIDDLE_CAMPAIGNS,
  ...LATE_CAMPAIGNS,
  ...END_CAMPAIGNS,
].sort((a, b) => a.year - b.year)

export const CAMPAIGN_BY_ID = new Map(CAMPAIGNS.map((c) => [c.id, c]))
