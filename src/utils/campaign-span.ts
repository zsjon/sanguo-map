import type { Campaign } from '@/types/campaign'

/** 전투가 이어진 기간 [시작, 끝] — period 문자열의 마지막 연도를 끝으로 본다 */
export const campaignSpan = (c: Campaign): [number, number] => {
  const years = (c.period.match(/\d{3}/g) ?? []).map(Number)
  return [c.year, Math.max(c.year, ...years)]
}
