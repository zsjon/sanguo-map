export type Headwear =
  | 'topknot'
  | 'crown'
  | 'guan'
  | 'helmet'
  | 'pheasant'
  | 'lunjin'
  | 'scarf'
  | 'feather'
  | 'daoist'
  | 'female'

export type Beard = 'none' | 'mustache' | 'goatee' | 'short' | 'longThin' | 'long' | 'spiky'
export type Eyes = 'calm' | 'narrow' | 'round' | 'gentle'
export type Brows = 'calm' | 'fierce' | 'soft'
export type FaceShape = 'normal' | 'wide' | 'narrow'

export interface PortraitTraits {
  female: boolean
  face: FaceShape
  skin: string
  hairColor: string
  beard: Beard
  beardColor: string
  eyes: Eyes
  eyeColor: string
  brows: Brows
  headwear: Headwear
  /** 두건·윤건처럼 천으로 된 관모의 색 */
  clothColor: string
  outfit: 'robe' | 'armor'
  metalColor: string
  robeColor: string
  trimColor: string
  bgColor: string
  longEars: boolean
  elderly: boolean
  eyePatch: boolean
}
