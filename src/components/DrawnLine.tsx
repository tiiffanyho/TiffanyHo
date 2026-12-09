import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * A single hand-drawn-looking line that waves in, draws a lightbulb, and waves out, that draws
 * itself in from left to right the first time it scrolls into view; clicking it draws it again.
 */
const PATH =
  // a loose wave in from the left…
  'M0,170 C50,178 90,128 150,134 C210,140 240,186 300,180 C340,176 372,158 392,148 ' +
  // …up the left side of the neck and round the glass of the bulb…
  'C404,142 414,140 418,132 C404,116 384,98 384,76 A56,56 0 1 1 496,76 C496,98 476,116 462,132 ' +
  // …a curly filament dipping into the glass and back out…
  'C452,118 452,100 462,92 C474,82 462,64 448,72 C434,80 446,98 432,104 C420,110 412,92 424,84 ' +
  // …down the screw base in three rungs to the tip…
  'C430,104 424,124 418,136 L462,136 L462,148 L418,148 L418,160 L462,160 L452,172 L428,172 ' +
  // …and away to the right in a lazy wave.
  'C436,184 470,190 506,180 C548,168 572,176 600,170 C636,164 668,160 700,168 C716,172 728,172 740,170'

export default function DrawnLine({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const [shown, setShown] = useState(false)
  const [run, setRun] = useState(0)   // bumped on each click, which redraws the line from the start

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // the tab panel scrolls inside its own box, so watch for the line inside that box
    const root = el.closest('.tab-panel') as HTMLElement | null
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShown(true); io.disconnect() } },
      { root, threshold: 0.6 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <button
      type="button"
      className={`drawn-line-btn ${className}`}
      onClick={() => { setShown(true); setRun(r => r + 1) }}
      aria-label="Draw the lightbulb again"
      title="Draw it again"
    >
    <svg ref={ref} className="drawn-line" viewBox="0 0 740 200" aria-hidden="true">
      <motion.path
        key={run}
        d={PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={shown ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
        transition={{ pathLength: { duration: 2.4, ease: [0.45, 0, 0.25, 1] }, opacity: { duration: 0.2 } }}
      />
    </svg>
    </button>
  )
}
