import { onBeforeUnmount, onMounted, reactive, ref, type Ref } from 'vue'
import type { Point } from '@/types/map'

interface ViewState {
  k: number
  tx: number
  ty: number
}

interface Options {
  width: number
  height: number
  center: Point
  maxZoom?: number
}

export function usePanZoom(el: Ref<SVGSVGElement | null>, opts: Options) {
  const view = reactive({ k: 1, tx: 0, ty: 0 })
  const fitK = ref(1)
  // 지도 전체가 들어가는 배율. 라벨 노출 단계는 화면 비율과 무관하게 이 값을 기준으로 잡는다
  const baseK = ref(1)
  const width = ref(0)
  const isDragging = ref(false)
  let size = { width: 0, height: 0 }
  // 사용자가 조작하기 전까지는 크기가 바뀔 때마다 전체 보기로 다시 맞춘다
  let touched = false

  // 지도가 항상 화면을 꽉 채우도록, 가장자리가 화면 안으로 들어오지 못하게 막는다
  const clampView = (v: ViewState) => {
    v.k = Math.min(Math.max(v.k, fitK.value), fitK.value * (opts.maxZoom ?? 14))
    v.tx = Math.min(0, Math.max(size.width - opts.width * v.k, v.tx))
    v.ty = Math.min(0, Math.max(size.height - opts.height * v.k, v.ty))
    return v
  }
  const clamp = () => clampView(view)

  let anim = 0
  const animateTo = (target: ViewState, ms = 900) => {
    cancelAnimationFrame(anim)
    const from = { ...view }
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms)
      const e = 1 - (1 - p) ** 3
      view.k = from.k + (target.k - from.k) * e
      view.tx = from.tx + (target.tx - from.tx) * e
      view.ty = from.ty + (target.ty - from.ty) * e
      if (p < 1) anim = requestAnimationFrame(tick)
    }
    anim = requestAnimationFrame(tick)
  }

  /** 주어진 점들이 모두 보이도록 부드럽게 이동한다. inset은 화면 가장자리를 가리는 UI의 크기 */
  const fitBounds = (
    points: Point[],
    inset: { top?: number; bottom?: number; left?: number; right?: number } = {},
  ) => {
    if (!points.length) return
    touched = true
    const xs = points.map((p) => p[0])
    const ys = points.map((p) => p[1])
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
    const { top = 0, bottom = 0, left = 0, right = 0 } = inset
    const w = size.width - left - right
    const h = size.height - top - bottom
    // 너무 좁은 범위는 주변 지형이 보이도록 최소 크기를 둔다
    const k = Math.min(w / Math.max(x1 - x0, 150) / 1.5, h / Math.max(y1 - y0, 110) / 1.5)
    const target = clampView({ k, tx: 0, ty: 0 })
    target.tx = left + w / 2 - ((x0 + x1) / 2) * target.k
    target.ty = top + h / 2 - ((y0 + y1) / 2) * target.k
    animateTo(clampView(target))
  }

  const centerOn = ([x, y]: Point, k = view.k) => {
    view.k = k
    view.tx = size.width / 2 - x * k
    view.ty = size.height / 2 - y * k
    clamp()
  }

  const fit = () => centerOn(opts.center, fitK.value)

  const zoomAt = (factor: number, cx = size.width / 2, cy = size.height / 2) => {
    touched = true
    const k0 = view.k
    view.k *= factor
    clamp()
    const r = view.k / k0
    view.tx = cx - (cx - view.tx) * r
    view.ty = cy - (cy - view.ty) * r
    clamp()
  }

  const flyTo = (p: Point, minRelZoom = 3) => {
    touched = true
    centerOn(p, Math.max(view.k, baseK.value * minRelZoom))
  }

  const local = (e: { clientX: number; clientY: number }): Point => {
    const r = el.value!.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top]
  }

  const pointers = new Map<number, Point>()
  let pinchDist = 0
  let moved = 0

  const onWheel = (e: WheelEvent) => {
    e.preventDefault()
    cancelAnimationFrame(anim)
    const [x, y] = local(e)
    zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0018)), x, y)
  }

  const onPointerDown = (e: PointerEvent) => {
    cancelAnimationFrame(anim)
    el.value?.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, [e.clientX, e.clientY])
    moved = 0
    touched = true
    isDragging.value = true
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()] as [Point, Point]
      pinchDist = Math.hypot(a[0] - b[0], a[1] - b[1])
    }
  }

  const onPointerMove = (e: PointerEvent) => {
    const prev = pointers.get(e.pointerId)
    if (!prev) return
    pointers.set(e.pointerId, [e.clientX, e.clientY])
    if (pointers.size === 1) {
      const dx = e.clientX - prev[0]
      const dy = e.clientY - prev[1]
      view.tx += dx
      view.ty += dy
      moved += Math.abs(dx) + Math.abs(dy)
      clamp()
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()] as [Point, Point]
      const d = Math.hypot(a[0] - b[0], a[1] - b[1])
      const [cx, cy] = local({ clientX: (a[0] + b[0]) / 2, clientY: (a[1] + b[1]) / 2 })
      moved = Infinity
      zoomAt(d / pinchDist, cx, cy)
      pinchDist = d
    }
  }

  // 드래그 없이 뗀 경우에만 true를 돌려 클릭으로 처리한다
  const onPointerUp = (e: PointerEvent) => {
    pointers.delete(e.pointerId)
    if (!pointers.size) isDragging.value = false
    return moved < 6
  }

  const onDblClick = (e: MouseEvent) => {
    const [x, y] = local(e)
    zoomAt(1.8, x, y)
  }

  let observer: ResizeObserver | undefined
  onMounted(() => {
    observer = new ResizeObserver(([entry]) => {
      if (!entry) return
      const { width: w, height: h } = entry.contentRect
      view.tx += (w - size.width) / 2
      view.ty += (h - size.height) / 2
      size = { width: w, height: h }
      width.value = w
      baseK.value = Math.min(w / opts.width, h / opts.height)
      // 화면을 빈틈없이 덮는 최소 배율
      fitK.value = Math.max(w / opts.width, h / opts.height)
      if (!touched) fit()
      else clamp()
    })
    // svg 요소 대신 부모 박스를 관찰해야 내용물 크기가 아닌 실제 화면 크기를 얻는다
    observer.observe(el.value!.parentElement!)
    el.value!.addEventListener('wheel', onWheel, { passive: false })
  })
  onBeforeUnmount(() => {
    observer?.disconnect()
    cancelAnimationFrame(anim)
    el.value?.removeEventListener('wheel', onWheel)
  })

  return {
    view,
    fitBounds,
    fitK,
    baseK,
    width,
    isDragging,
    fit,
    zoomAt,
    flyTo,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onDblClick,
  }
}
