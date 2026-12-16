import { GUANDU } from '@/data/campaigns/guandu'
import type { Campaign } from '@/types/campaign'

export const CAMPAIGNS: Campaign[] = [GUANDU]

export const CAMPAIGN_BY_ID = new Map(CAMPAIGNS.map((c) => [c.id, c]))
