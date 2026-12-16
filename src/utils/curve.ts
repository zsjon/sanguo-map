import type { Point } from '@/types/map'

const lerp = (a: Point, b: Point, t: number): Point => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
]

/** 점 두 개면 살짝 휜 호로, 세 개 이상이면 Catmull-Rom 곡선으로 고르게 샘플링한다 */
export function sampleRoute(points: Point[], samples = 48): Point[] {
  if (points.length < 2) return points
  if (points.length === 2) {
    const [a, b] = points as [Point, Point]
    const len = Math.hypot(b[0] - a[0], b[1] - a[1])
    const mid = lerp(a, b, 0.5)
    const bend = len * 0.12
    const ctrl: Point = [
      mid[0] - ((b[1] - a[1]) / len) * bend,
      mid[1] + ((b[0] - a[0]) / len) * bend,
    ]
    return Array.from({ length: samples + 1 }, (_, i) => {
      const t = i / samples
      return lerp(lerp(a, ctrl, t), lerp(ctrl, b, t), t)
    })
  }

  const out: Point[] = []
  const per = Math.max(4, Math.round(samples / (points.length - 1)))
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)]!
    const p1 = points[i]!
    const p2 = points[i + 1]!
    const p3 = points[Math.min(points.length - 1, i + 2)]!
    for (let j = 0; j < per; j++) {
      const t = j / per
      const t2 = t * t
      const t3 = t2 * t
      out.push(
        [0, 1].map(
          (d) =>
            0.5 *
            (2 * p1[d]! +
              (-p0[d]! + p2[d]!) * t +
              (2 * p0[d]! - 5 * p1[d]! + 4 * p2[d]! - p3[d]!) * t2 +
              (-p0[d]! + 3 * p1[d]! - 3 * p2[d]! + p3[d]!) * t3),
        ) as Point,
      )
    }
  }
  out.push(points[points.length - 1]!)
  return out
}

/** 누적 길이 기준으로 t(0~1)까지 자른 경로와 끝점의 진행 방향 */
export function truncateRoute(points: Point[], t: number): { points: Point[]; angle: number } {
  const seg = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i]![0], p[1] - points[i]![1]))
  let remain = seg.reduce((a, b) => a + b, 0) * Math.min(1, Math.max(0, t))
  const out: Point[] = [points[0]!]
  for (let i = 0; i < seg.length; i++) {
    if (remain >= seg[i]!) {
      out.push(points[i + 1]!)
      remain -= seg[i]!
      continue
    }
    out.push(lerp(points[i]!, points[i + 1]!, remain / seg[i]!))
    break
  }
  const [from, to] =
    out.length > 1
      ? [out[out.length - 2]!, out[out.length - 1]!]
      : [points[0]!, points[1] ?? points[0]!]
  return { points: out, angle: Math.atan2(to[1] - from[1], to[0] - from[0]) }
}
