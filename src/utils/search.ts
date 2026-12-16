import { CAMPAIGNS } from '@/data/campaigns'
import { PEOPLE } from '@/data/people'
import { PLACES } from '@/data/places'
import { ALLEGIANCE_BY_ID } from '@/data/allegiances'
import { formatLifespan } from '@/utils/person'
import { PLACE_KIND_LABEL } from '@/utils/place'

export type SearchKind = 'person' | 'place' | 'campaign'

export interface SearchItem {
  kind: SearchKind
  id: string
  title: string
  hanja: string
  sub: string
  /** 정규화한 검색어 후보. 앞쪽일수록 대표 이름이다 */
  keys: string[]
}

export interface SearchGroup {
  label: string
  kind: SearchKind
  items: SearchItem[]
}

const CHOSEONG = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'

const normalize = (s: string) => s.toLowerCase().replace(/[\s·()]/g, '')

/** 한글 음절을 초성으로 바꾼다 (예: 제갈량 → ㅈㄱㄹ) */
const toChoseong = (s: string) =>
  [...s]
    .map((ch) => {
      const code = ch.charCodeAt(0) - 0xac00
      return code >= 0 && code < 11172 ? CHOSEONG[Math.floor(code / 588)] : ch
    })
    .join('')

const isChoseongQuery = (q: string) => /^[ㄱ-ㅎ]+$/.test(q)

const INDEX: SearchItem[] = [
  ...PEOPLE.map((p) => ({
    kind: 'person' as const,
    id: p.id,
    title: p.ko,
    hanja: p.hanja,
    sub: `${ALLEGIANCE_BY_ID[p.faction].ko} · ${formatLifespan(p)}${p.courtesy ? ` · 자 ${p.courtesy.ko}` : ''}`,
    keys: [p.ko, p.hanja, p.courtesy?.ko ?? '', p.courtesy?.hanja ?? '']
      .filter(Boolean)
      .map(normalize),
  })),
  ...PLACES.map((p) => ({
    kind: 'place' as const,
    id: p.id,
    title: p.ko,
    hanja: p.hanja,
    sub: PLACE_KIND_LABEL[p.kind],
    keys: [p.ko, p.hanja].map(normalize),
  })),
  ...CAMPAIGNS.map((c) => ({
    kind: 'campaign' as const,
    id: c.id,
    title: c.ko,
    hanja: c.hanja,
    sub: `${c.period} · ${c.chapters}`,
    keys: [c.ko, c.hanja, String(c.year)].map(normalize),
  })),
]

const GROUP_LABEL: Record<SearchKind, string> = {
  person: '인물',
  place: '지명',
  campaign: '전투 기록',
}
const GROUP_ORDER: SearchKind[] = ['person', 'place', 'campaign']
const PER_GROUP = 6

/** 정확히 일치 > 앞부분 일치 > 포함 순으로 점수를 매긴다. 0이면 불일치 */
const score = (item: SearchItem, q: string, choseong: boolean) => {
  let best = 0
  item.keys.forEach((raw, i) => {
    const key = choseong ? toChoseong(raw) : raw
    const bonus = i === 0 ? 1 : 0
    if (key === q) best = Math.max(best, 30 + bonus)
    else if (key.startsWith(q)) best = Math.max(best, 20 + bonus)
    else if (key.includes(q)) best = Math.max(best, 10 + bonus)
  })
  return best
}

export const searchAll = (query: string): SearchGroup[] => {
  const q = normalize(query)
  if (!q) return []
  const choseong = isChoseongQuery(q)
  const scored = INDEX.map((item) => ({ item, s: score(item, q, choseong) })).filter((x) => x.s > 0)
  return GROUP_ORDER.map((kind) => ({
    kind,
    label: GROUP_LABEL[kind],
    items: scored
      .filter((x) => x.item.kind === kind)
      .sort((a, b) => b.s - a.s || a.item.title.length - b.item.title.length)
      .slice(0, PER_GROUP)
      .map((x) => x.item),
  })).filter((g) => g.items.length > 0)
}
