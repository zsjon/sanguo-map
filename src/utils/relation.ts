import { RELATIONS } from '@/data/relations'
import { PERSON_BY_ID } from '@/data/people'
import type { Person } from '@/types/person'
import type { Relation, RelationKind } from '@/types/relation'

export interface PersonRelation {
  other: Person
  kind: RelationKind
  label: string
  note?: string
}

export const RELATION_KIND_META: Record<RelationKind, { label: string; color: string }> = {
  sworn: { label: '의형제', color: '#e0b84a' },
  lord: { label: '주종', color: '#6f9bd1' },
  parent: { label: '부모·자식', color: '#5fb37a' },
  sibling: { label: '형제', color: '#7fc8a9' },
  spouse: { label: '혼인', color: '#e58fb1' },
  kin: { label: '일족·인척', color: '#9fb86a' },
  mentor: { label: '사제', color: '#b18be0' },
  friend: { label: '벗·인연', color: '#9fb2bf' },
  rival: { label: '맞수', color: '#e08a3c' },
  betrayed: { label: '배신', color: '#b06ad0' },
  killed: { label: '죽임', color: '#d6453a' },
}

export const RELATION_KIND_ORDER = Object.keys(RELATION_KIND_META) as RelationKind[]

const FEMALE = new Set([
  'diaochan',
  'cai-yan',
  'empress-fu',
  'lady-gan',
  'lady-mi',
  'lady-cai',
  'lady-zhen',
  'lady-zou',
  'lady-wu',
  'wu-guotai',
  'sun-shangxiang',
  'da-qiao',
  'xiao-qiao',
  'zhurong',
])
const isFemale = (id: string) => FEMALE.has(id)

/** 관계를 한 사람 쪽에서 읽은 호칭. self가 a인지 b인지에 따라 달라진다 */
const labelFor = (rel: Relation, selfIsA: boolean): string => {
  if (rel.labels) return selfIsA ? rel.labels[0] : rel.labels[1]
  const other = selfIsA ? rel.b : rel.a
  const female = isFemale(other)
  switch (rel.kind) {
    case 'sworn':
      return '의형제'
    case 'lord':
      return selfIsA ? '주군' : '신하'
    case 'parent':
      if (selfIsA) return female ? '딸' : '아들'
      return female ? '어머니' : '아버지'
    case 'sibling':
      return female ? '자매' : '형제'
    case 'spouse':
      return female ? '아내' : '남편'
    case 'kin':
      return '일족'
    case 'mentor':
      return selfIsA ? '제자' : '스승'
    case 'friend':
      return '벗'
    case 'rival':
      return '맞수'
    case 'betrayed':
      return selfIsA ? '배신한 상대' : '배신한 사람'
    case 'killed':
      return selfIsA ? '죽인 상대' : '죽인 사람'
  }
}

const BY_PERSON = (() => {
  const map = new Map<string, PersonRelation[]>()
  const add = (self: string, rel: Relation, selfIsA: boolean) => {
    const other = PERSON_BY_ID.get(selfIsA ? rel.b : rel.a)
    if (!other) return
    const list = map.get(self) ?? []
    list.push({ other, kind: rel.kind, label: labelFor(rel, selfIsA), note: rel.note })
    map.set(self, list)
  }
  for (const rel of RELATIONS) {
    add(rel.a, rel, true)
    add(rel.b, rel, false)
  }
  for (const list of map.values()) {
    list.sort((x, y) => RELATION_KIND_ORDER.indexOf(x.kind) - RELATION_KIND_ORDER.indexOf(y.kind))
  }
  return map
})()

export const relationsOf = (personId: string): PersonRelation[] => BY_PERSON.get(personId) ?? []

/** 같은 상대와의 여러 관계를 한 묶음으로 합친다 (예: 주군이자 아버지) */
export const groupRelationsByPerson = (rels: PersonRelation[]) => {
  const map = new Map<string, { other: Person; relations: PersonRelation[] }>()
  for (const rel of rels) {
    const entry = map.get(rel.other.id) ?? { other: rel.other, relations: [] }
    entry.relations.push(rel)
    map.set(rel.other.id, entry)
  }
  return [...map.values()]
}
