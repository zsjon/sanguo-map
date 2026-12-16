import { CAMPAIGNS } from '@/data/campaigns'
import { JOURNEYS } from '@/data/journeys'
import { PLACE_BY_ID } from '@/data/places'
import { formatLifespan, getAllegianceAt } from '@/utils/person'
import type { Campaign, CampaignStep } from '@/types/campaign'
import type { JourneyStop } from '@/types/journey'
import type { Person } from '@/types/person'

const yearOf = (date: string, fallback: number) => Number(date.match(/\d{3}/)?.[0] ?? fallback)

/** 직접 정리한 행적이 없으면 참전한 전투 기록에서 만든다 */
export const journeyStops = (person: Person): JourneyStop[] => {
  const manual = JOURNEYS[person.id]
  if (manual) return manual
  return CAMPAIGNS.flatMap((c) => {
    for (const step of c.steps) {
      const led = step.moves.find((m) => m.commanders?.includes(person.id))
      if (!led && !step.people?.includes(person.id)) continue
      const last = led?.route.at(-1)
      const place = typeof last === 'string' ? last : c.place
      return [
        {
          year: yearOf(step.date, c.year),
          place,
          title: c.ko,
          note: `${step.title}. ${step.summary}`,
          kind: led?.kind === 'retreat' ? 'retreat' : undefined,
          event: 'battle',
          campaign: c.id,
        } satisfies JourneyStop,
      ]
    }
    return []
  }).sort((a, b) => a.year - b.year)
}

const placeName = (stop: JourneyStop) =>
  typeof stop.place === 'string'
    ? (PLACE_BY_ID.get(stop.place)?.ko ?? stop.place)
    : (stop.label ?? '')

const samePlace = (a: JourneyStop, b: JourneyStop) =>
  typeof a.place === 'string' ? a.place === b.place : a.place.join() === String(b.place)

export const buildJourney = (person: Person): Campaign | undefined => {
  const stops = journeyStops(person)
  if (stops.length < 2) return undefined
  const steps: CampaignStep[] = stops.map((stop, i) => {
    const prev = stops[i - 1]
    const faction = getAllegianceAt(person, stop.year) ?? person.faction
    const moved = prev && !samePlace(prev, stop)
    return {
      date: `${stop.year}년 · ${placeName(stop)}`,
      title: stop.title,
      summary: stop.note,
      moves: moved
        ? [{ faction, route: [prev.place, stop.place], kind: stop.kind ?? 'advance', size: 1 }]
        : [],
      events: [
        {
          place: stop.place,
          kind: stop.event ?? 'info',
          label: stop.title,
          faction,
          order: moved ? 1 : 0,
        },
      ],
      people: stop.with,
      campaignId: stop.campaign,
    }
  })
  return {
    id: `journey-${person.id}`,
    journeyOf: person.id,
    ko: `${person.ko}의 행적`,
    hanja: person.hanja,
    period: formatLifespan(person),
    year: stops[0]!.year,
    chapters: `${stops.length}곳`,
    place: typeof stops[0]!.place === 'string' ? stops[0]!.place : person.base,
    summary: person.bio,
    sides: [{ faction: person.faction, label: person.ko }],
    steps,
  }
}
