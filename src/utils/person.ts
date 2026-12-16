import type { AllegianceId, Person } from '@/types/person'

/** 해당 연도에 속한 세력. 기간을 모르는 소속은 앞뒤 소속 사이로 본다 */
export const getAllegianceAt = (person: Person, year: number): AllegianceId | undefined => {
  if ((person.born && year < person.born) || (person.died && year > person.died)) return undefined
  const hit = [...person.allegiances]
    .reverse()
    .find((a) => (a.from === undefined || a.from <= year) && (a.to === undefined || year <= a.to))
  return hit?.id
}

export const isAliveIn = (person: Person, year: number) =>
  (!person.born || person.born <= year) && (!person.died || year <= person.died)

export const formatLifespan = ({ born, died }: Person) => `${born ?? '?'} ~ ${died ?? '?'}`

export const formatPeriod = ({ from, to }: { from?: number; to?: number }) =>
  from === undefined && to === undefined ? '' : `${from ?? '?'} ~ ${to ?? '?'}`
