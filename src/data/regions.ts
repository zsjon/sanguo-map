import type { AreaLabel, Faction, Province, ProvinceId } from '@/types/map'

export const PROVINCES: Province[] = [
  { id: 'sili', ko: '사례', hanja: '司隸', coord: [110.2, 35.25], color: '#d9c48c' },
  { id: 'yu', ko: '예주', hanja: '豫州', coord: [114.75, 33.35], color: '#c9a66c' },
  { id: 'ji', ko: '기주', hanja: '冀州', coord: [115.6, 37.35], color: '#bdb47c' },
  { id: 'yan', ko: '연주', hanja: '兗州', coord: [116.2, 35.55], color: '#d8b67e' },
  { id: 'xu', ko: '서주', hanja: '徐州', coord: [118.75, 34.05], color: '#c3a075' },
  { id: 'qing', ko: '청주', hanja: '青州', coord: [119.3, 36.95], color: '#cbbf88' },
  { id: 'jing', ko: '형주', hanja: '荊州', coord: [111.9, 28.0], color: '#b0b37e' },
  { id: 'yang', ko: '양주', hanja: '揚州', coord: [117.6, 28.3], color: '#c7ad7a' },
  { id: 'yi', ko: '익주', hanja: '益州', coord: [104.6, 27.6], color: '#cf9d72' },
  { id: 'liang', ko: '양주', hanja: '涼州', coord: [101.2, 38.3], color: '#d3c49c' },
  { id: 'bing', ko: '병주', hanja: '并州', coord: [110.6, 39.2], color: '#b8a077' },
  { id: 'you', ko: '유주', hanja: '幽州', coord: [117.2, 40.7], color: '#c5b18a' },
  { id: 'jiao', ko: '교주', hanja: '交州', coord: [109.6, 22.6], color: '#bba47a' },
]

export const PROVINCE_BY_ID = Object.fromEntries(PROVINCES.map((p) => [p.id, p])) as Record<
  ProvinceId,
  Province
>

// 222년(이릉대전 무렵) 기준 세력권
export const FACTIONS_222: Faction[] = [
  { id: 'wei', ko: '위', hanja: '魏', coord: [113.0, 36.2], color: '#3d6fae' },
  { id: 'shu', ko: '촉', hanja: '蜀', coord: [104.6, 29.4], color: '#3c8a57' },
  { id: 'wu', ko: '오', hanja: '吳', coord: [115.5, 27.6], color: '#b9413a' },
  { id: 'gs', ko: '공손씨', hanja: '公孫', coord: [123.2, 40.5], color: '#8c7b58' },
]

export const PEOPLES: AreaLabel[] = [
  { ko: '선비', hanja: '鮮卑', coord: [111.0, 42.4] },
  { ko: '강', hanja: '羌', coord: [98.0, 34.6] },
  { ko: '오환', hanja: '烏桓', coord: [119.6, 42.3] },
  { ko: '고구려', hanja: '高句麗', coord: [126.9, 41.6] },
  { ko: '산월', hanja: '山越', coord: [119.2, 27.3] },
  { ko: '남만', hanja: '南蠻', coord: [101.6, 23.2] },
]

export const WATERS: AreaLabel[] = [
  { ko: '황하', hanja: '黃河', coord: [110.55, 37.6], rotate: -80 },
  { ko: '장강', hanja: '長江', coord: [116.4, 30.05], rotate: 30 },
  { ko: '한수', hanja: '漢水', coord: [111.0, 32.75], rotate: 12 },
  { ko: '회수', hanja: '淮水', coord: [116.2, 33.05], rotate: 8 },
  { ko: '위수', hanja: '渭水', coord: [107.6, 34.5] },
  { ko: '동정호', hanja: '洞庭湖', coord: [112.55, 29.6] },
  { ko: '팽려택', hanja: '彭蠡澤', coord: [116.2, 28.75] },
]

export const MOUNTAINS: AreaLabel[] = [
  { ko: '진령', hanja: '秦嶺', coord: [108.4, 33.75] },
  { ko: '태항산', hanja: '太行山', coord: [113.55, 36.9] },
  { ko: '대파산', hanja: '大巴山', coord: [108.2, 32.2] },
]
