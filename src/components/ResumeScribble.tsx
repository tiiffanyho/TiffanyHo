import { useEffect, useState, type RefObject } from 'react'

interface Props {
  /** the row the line is drawn in (the line is positioned relative to it) */
  rowRef: RefObject<HTMLElement | null>
  /** the button the line circles around */
  targetRef: RefObject<HTMLElement | null>
}

/**
 * A hand-drawn line that starts under the active tab ("Experience"), wanders across the
 * empty space and loops around the resume button a few times. It sits behind the button.
 */
export default function ResumeScribble({ rowRef, targetRef }: Props) {
  const [geo, setGeo] = useState<{ tail: string; loops: string; hx: number; hy: number; w: number; h: number } | null>(null)

  useEffect(() => {
    const row = rowRef.current
    const btn = targetRef.current
    if (!row || !btn) return

    function measure() {
      if (!row || !btn) return
      const r = row.getBoundingClientRect()
      const b = btn.getBoundingClientRect()
      const tab = document.querySelector('.tab.active') as HTMLElement | null
      const t = tab?.getBoundingClientRect()

      // start just under the active tab, inside the panel
      const sx = t ? t.left + t.width / 2 - r.left : r.width * 0.3
      const sy = -28
      // the loops: an ellipse a little bigger than the button
      const cx = b.left + b.width / 2 - r.left
      const cy = b.top + b.height / 2 - r.top
      const rx = b.width / 2 + 16
      const ry = b.height / 2 + 11
      const p0x = cx - rx

      const f = (n: number) => n.toFixed(1)

      // the tail: a wavy line from the tab with a little loop-de-loop in the middle
      const midX = (sx + p0x) / 2
      const my = cy + 12
      let tail = `M ${f(sx)} ${sy} C ${f(sx + 20)} ${sy + 50}, ${f(midX - 90)} ${cy + 40}, ${f(midX)} ${f(my)}`
      // a cursive loop (it crosses over itself, like the "l" in handwriting)
      for (let i = 1; i <= 48; i++) {
        const ph = (i / 48) * Math.PI * 2
        tail += ` L ${f(midX + 4 * ph + 13 * Math.sin(ph))} ${f(my - 13 * (1 - Math.cos(ph)))}`
      }
      const lx = midX + 8 * Math.PI
      tail += ` C ${f(lx + 60)} ${cy + 30}, ${f(p0x - 40)} ${cy + 26}, ${f(p0x)} ${f(cy)}`

      // the loops: about 2½ wobbly circles around the button, each one a touch different
      let loops = `M ${f(p0x)} ${f(cy)}`
      const turns = 2.6
      const steps = Math.round(turns * 72)
      for (let i = 1; i <= steps; i++) {
        const th = Math.PI + (i / steps) * turns * Math.PI * 2
        const k = i / steps
        const wob = 1 + 0.05 * Math.sin(th * 3 + 1.3) + 0.03 * Math.sin(th * 5)
        const grow = 1 + 0.06 * Math.sin(k * Math.PI * turns)
        loops += ` L ${f(cx + rx * wob * grow * Math.cos(th) + 3 * Math.sin(k * 9))} ${f(cy + ry * wob * grow * Math.sin(th) + 2 * Math.cos(k * 7))}`
      }

      // a little heart doodled at the top-right of the circles
      const hx = cx + rx * 0.82
      const hy = cy - ry - 6
      setGeo({ tail, loops, hx, hy, w: r.width, h: r.height })
    }

    // wait until the tab has finished sliding in (the row stops moving), then measure once,
    // so the line is drawn in its final place instead of jumping from where it started
    let raf = 0
    let lastX = NaN
    let lastY = NaN
    let still = 0
    let ro: ResizeObserver | null = null
    function settle() {
      if (!row) return
      const { left, top } = row.getBoundingClientRect()
      still = Math.abs(left - lastX) < 0.5 && Math.abs(top - lastY) < 0.5 ? still + 1 : 0
      lastX = left
      lastY = top
      if (still < 4) { raf = requestAnimationFrame(settle); return }
      measure()
      // after that, only re-measure when the layout actually changes size
      let first = true
      ro = new ResizeObserver(() => { if (first) { first = false; return } measure() })
      ro.observe(row)
    }
    raf = requestAnimationFrame(settle)
    return () => { cancelAnimationFrame(raf); ro?.disconnect() }
  }, [rowRef, targetRef])

  if (!geo) return null
  return (
    <svg className="resume-scribble" width={geo.w} height={geo.h} aria-hidden="true">
      <path className="rs-tail" pathLength={1} d={geo.tail} />
      <path className="rs-loops" pathLength={1} d={geo.loops} />
      <g transform={`translate(${geo.hx.toFixed(1)} ${geo.hy.toFixed(1)}) rotate(14)`}>
        <path className="rs-heart" d="M0 4 C -1 -1, -8 -2, -8 3 C -8 8, -2 10, 0 13 C 2 10, 8 8, 8 3 C 8 -2, 1 -1, 0 4 Z" />
      </g>
    </svg>
  )
}
