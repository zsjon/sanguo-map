import { onBeforeUnmount, onMounted, reactive, ref, type Ref } from 'vue'
import type { Point } from '@/types/map'

interface Options {
  width: number
  height: number
  center: Point
  minZoom?: number
  maxZoom?: number
}

export function usePanZoom(el: Ref<SVGSVGElement | null>, opts: Options) {
  const view = reactive({ k: 1, tx: 0, ty: 0 })
  const fitK = ref(1)
  const isDragging = ref(false)
  let size = { width: 0, height: 0 }
  // 사용자가 조작하기 전까지는 크기가 바뀔 때마다 전체 보기로 다시 맞춘다
  let touched = false

  const clamp = () => {
    view.k = Math.min(
      Math.max(view.k, fitK.value * (opts.minZoom ?? 0.8)),
      fitK.value * (opts.maxZoom ?? 14),
    )
    const mx = size.width * 0.6
    const my = size.height * 0.6
    view.tx = Math.min(mx, Math.max(size.width - opts.width * view.k - mx, view.tx))
    view.ty = Math.min(my, Math.max(size.height - opts.height * view.k - my, view.ty))
  }

  const centerOn = ([x, y]: Point, k = view.k) => {
    view.k = k
    view.tx = size.width / 2 - x * k
    view.ty = size.height / 2 - y * k
    clamp()
  }

  const fit = () => centerOn(opts.center, fitK.value * 1.08)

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
    centerOn(p, Math.max(view.k, fitK.value * minRelZoom))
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
    const [x, y] = local(e)
    zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0018)), x, y)
  }

  const onPointerDown = (e: PointerEvent) => {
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
      const { width, height } = entry.contentRect
      view.tx += (width - size.width) / 2
      view.ty += (height - size.height) / 2
      size = { width, height }
      fitK.value = Math.min(width / opts.width, height / opts.height)
      if (!touched) fit()
      else clamp()
    })
    // svg 요소 대신 부모 박스를 관찰해야 내용물 크기가 아닌 실제 화면 크기를 얻는다
    observer.observe(el.value!.parentElement!)
    el.value!.addEventListener('wheel', onWheel, { passive: false })
  })
  onBeforeUnmount(() => {
    observer?.disconnect()
    el.value?.removeEventListener('wheel', onWheel)
  })

  return {
    view,
    fitK,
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
