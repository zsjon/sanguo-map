import { ALLEGIANCE_BY_ID } from '@/data/allegiances'
import { DAOIST_IDS, EMPEROR_IDS, FEMALE_IDS, PORTRAIT_OVERRIDES } from '@/data/portraits'
import type { Person } from '@/types/person'
import type { Beard, Eyes, Headwear, PortraitTraits } from '@/types/portrait'

const SKINS = ['#efcfa9', '#e7c29b', '#e0b68e', '#d8aa80']
const ROBES = [
  '#5b3a29',
  '#2f4858',
  '#6b4f2a',
  '#3e4a3d',
  '#7a2e2e',
  '#2c3e66',
  '#4a3b5c',
  '#55524a',
]
const MALE_BEARDS: Beard[] = ['mustache', 'goatee', 'short', 'longThin', 'goatee', 'short', 'none']
const MALE_EYES: Eyes[] = ['calm', 'narrow', 'calm', 'round', 'gentle']

const METALS = ['#7d828c', '#8a7a5c', '#5f6570', '#9a9488']
const HAIR_BLACK = '#1e1b1a'
const HAIR_GRAY = '#8e8a84'

const hash = (s: string) => {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}
const pick = <T>(list: T[], seed: number) => list[seed % list.length]!

const defaultHeadwear = (person: Person, female: boolean, seed: number): Headwear => {
  if (female) return 'female'
  if (person.faction === 'huangjin') return 'scarf'
  if (person.faction === 'nanman') return 'feather'
  if (EMPEROR_IDS.has(person.id)) return 'crown'
  if (DAOIST_IDS.has(person.id)) return 'daoist'
  if (person.role === 'general') return 'helmet'
  if (person.role === 'other') return seed % 3 ? 'topknot' : 'guan'
  return 'guan'
}

export const getPortraitTraits = (person: Person): PortraitTraits => {
  const seed = hash(person.id)
  const female = FEMALE_IDS.has(person.id)
  const factionColor = ALLEGIANCE_BY_ID[person.faction].color
  const lifespan = person.born && person.died ? person.died - person.born : undefined
  const override = PORTRAIT_OVERRIDES[person.id] ?? {}
  const elderly = override.elderly ?? (lifespan !== undefined && lifespan >= 68)
  const young = lifespan !== undefined && lifespan <= 28
  const general = person.role === 'general'

  const hairColor = elderly ? HAIR_GRAY : HAIR_BLACK
  const traits: PortraitTraits = {
    female,
    face: female ? 'narrow' : seed % 7 === 0 ? 'wide' : 'normal',
    skin: pick(SKINS, seed >>> 3),
    hairColor,
    beard: female || young ? 'none' : pick(MALE_BEARDS, seed >>> 5),
    beardColor: hairColor,
    eyes: female ? 'gentle' : general && seed % 2 ? 'round' : pick(MALE_EYES, seed >>> 7),
    eyeColor: '#1d1a18',
    brows: female ? 'soft' : general && seed % 3 ? 'fierce' : seed % 3 ? 'calm' : 'soft',
    headwear: defaultHeadwear(person, female, seed),
    clothColor: person.faction === 'huangjin' ? '#d9b628' : '#2b3a4a',
    outfit: general ? 'armor' : 'robe',
    metalColor: pick(METALS, seed >>> 11),
    robeColor: pick(ROBES, seed >>> 9),
    trimColor: factionColor,
    bgColor: factionColor,
    longEars: false,
    elderly,
    eyePatch: false,
  }
  return { ...traits, ...override }
}
