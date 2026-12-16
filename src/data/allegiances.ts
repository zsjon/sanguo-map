import type { Allegiance, AllegianceId, PersonRole } from '@/types/person'

export const ALLEGIANCES: Allegiance[] = [
  { id: 'han', ko: '후한 조정', color: '#c9a74a' },
  { id: 'huangjin', ko: '황건적', color: '#d9b628' },
  { id: 'dongzhuo', ko: '동탁', color: '#6b4c3b' },
  { id: 'yuanshao', ko: '원소', color: '#8a6d9e' },
  { id: 'yuanshu', ko: '원술', color: '#a0789a' },
  { id: 'lubu', ko: '여포', color: '#7d3f52' },
  { id: 'gongsunzan', ko: '공손찬', color: '#5f7f8c' },
  { id: 'taoqian', ko: '도겸', color: '#7f8f6a' },
  { id: 'liubiao', ko: '유표', color: '#5e8f86' },
  { id: 'liuzhang', ko: '유장', color: '#8b8a52' },
  { id: 'zhanglu', ko: '장로', color: '#9a8a6e' },
  { id: 'xiliang', ko: '서량(마등·한수)', color: '#a3744e' },
  { id: 'zhangxiu', ko: '장수', color: '#7a6a5a' },
  { id: 'wei', ko: '조조 · 위', color: '#3d6fae' },
  { id: 'shu', ko: '유비 · 촉한', color: '#3c8a57' },
  { id: 'wu', ko: '손씨 · 오', color: '#b9413a' },
  { id: 'jin', ko: '진(晉)', color: '#5b5f8f' },
  { id: 'liaodong', ko: '요동 공손씨', color: '#8c7b58' },
  { id: 'nanman', ko: '남만', color: '#9b6b3a' },
  { id: 'none', ko: '무소속', color: '#8a8a8a' },
]

export const ALLEGIANCE_BY_ID = Object.fromEntries(ALLEGIANCES.map((a) => [a.id, a])) as Record<
  AllegianceId,
  Allegiance
>

export const PERSON_ROLE_LABEL: Record<PersonRole, string> = {
  ruler: '군주',
  general: '무장',
  strategist: '책사',
  official: '문관',
  other: '기타',
}
