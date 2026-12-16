export type RelationKind =
  | 'sworn'
  | 'lord'
  | 'parent'
  | 'sibling'
  | 'spouse'
  | 'kin'
  | 'mentor'
  | 'friend'
  | 'rival'
  | 'betrayed'
  | 'killed'

/**
 * a와 b의 관계. 방향이 있는 관계는 a 쪽에서 읽는다.
 * lord: a가 b를 섬김 / parent: a가 b의 부모 / mentor: a가 b의 스승
 * betrayed: a가 b를 배신 / killed: a가 b를 죽임(또는 죽음으로 몰아넣음)
 */
export interface Relation {
  a: string
  b: string
  kind: RelationKind
  /** 기본 호칭 대신 쓸 호칭 [a가 본 b, b가 본 a] */
  labels?: [string, string]
  note?: string
}
