import type { PortraitTraits } from '@/types/portrait'

export const FEMALE_IDS = new Set([
  'diaochan',
  'lady-gan',
  'lady-mi',
  'sun-shangxiang',
  'da-qiao',
  'xiao-qiao',
  'zhurong',
  'empress-fu',
  'cai-yan',
  'lady-cai',
  'lady-zhen',
  'lady-zou',
  'lady-wu',
  'wu-guotai',
])

// 면류관을 쓰는 황제
export const EMPEROR_IDS = new Set([
  'ling-di',
  'shao-di',
  'liu-xie',
  'cao-pi',
  'cao-rui',
  'cao-fang',
  'cao-mao',
  'cao-huan',
  'liu-bei',
  'liu-shan',
  'sun-quan',
  'sun-liang',
  'sun-xiu',
  'sun-hao',
  'yuan-shu',
  'sima-yan',
])

export const DAOIST_IDS = new Set(['zuo-ci', 'yu-ji', 'hua-tuo', 'sima-hui', 'guan-lu', 'xu-shao'])

const RED_FACE = '#b5523b'
const DARK_FACE = '#8a5a3c'

// 연의 묘사에서 두드러지는 외모만 따로 지정한다
export const PORTRAIT_OVERRIDES: Record<string, Partial<PortraitTraits>> = {
  'guan-yu': {
    skin: RED_FACE,
    beard: 'long',
    eyes: 'narrow',
    brows: 'fierce',
    headwear: 'scarf',
    clothColor: '#2f6b45',
    outfit: 'robe',
    robeColor: '#2f6b45',
  },
  'zhang-fei': { skin: DARK_FACE, beard: 'spiky', eyes: 'round', brows: 'fierce', face: 'wide' },
  'liu-bei': { longEars: true, beard: 'goatee', eyes: 'gentle', brows: 'soft' },
  'zhuge-liang': {
    headwear: 'lunjin',
    clothColor: '#2b3a4a',
    beard: 'longThin',
    eyes: 'calm',
    brows: 'soft',
    robeColor: '#e6e1d3',
  },
  'cao-cao': { headwear: 'guan', beard: 'goatee', eyes: 'narrow', brows: 'calm' },
  'lu-bu': { headwear: 'pheasant', beard: 'none', eyes: 'round', brows: 'fierce', outfit: 'armor' },
  'sun-quan': {
    elderly: false,
    hairColor: '#1e1b1a',
    beard: 'short',
    beardColor: '#5b3a63',
    eyeColor: '#2f7a64',
  },
  'zhao-yun': { beard: 'none', trimColor: '#e9e9e9', eyes: 'calm', brows: 'calm' },
  'huang-zhong': { elderly: true, beard: 'longThin', brows: 'fierce' },
  'dong-zhuo': { face: 'wide', beard: 'short', eyes: 'narrow', headwear: 'guan' },
  'zhou-yu': { beard: 'none', eyes: 'calm', headwear: 'guan' },
  'ma-chao': { beard: 'none', trimColor: '#e9e9e9' },
  'xiahou-dun': { eyePatch: true, beard: 'short', brows: 'fierce' },
  'dian-wei': { face: 'wide', beard: 'spiky', skin: DARK_FACE, eyes: 'round' },
  'xu-chu': { face: 'wide', beard: 'short', eyes: 'round', headwear: 'topknot' },
  'sima-yi': { eyes: 'narrow', beard: 'goatee', headwear: 'guan' },
  'pang-tong': { face: 'wide', beard: 'short', brows: 'fierce', headwear: 'topknot' },
  'liu-shan': { face: 'wide', beard: 'none', eyes: 'gentle' },
  'meng-huo': { skin: DARK_FACE, beard: 'spiky', eyes: 'round', brows: 'fierce' },
  wutugu: { skin: '#6e4a33', face: 'wide', beard: 'none', eyes: 'round', brows: 'fierce' },
  zhurong: { skin: '#c9946b', headwear: 'feather', outfit: 'armor' },
  'sun-shangxiang': { outfit: 'armor' },
  'zhang-jiao': { elderly: true, beard: 'longThin' },
  'jiang-wei': { beard: 'mustache' },
  'gan-ning': { headwear: 'scarf', clothColor: '#8a2f2a', beard: 'short', brows: 'fierce' },
  'huang-gai': { elderly: true, beard: 'short' },
  'yan-yan': { elderly: true, beard: 'longThin' },
  'hua-tuo': { elderly: true, beard: 'longThin' },
  'sima-hui': { elderly: true, beard: 'longThin' },
}
