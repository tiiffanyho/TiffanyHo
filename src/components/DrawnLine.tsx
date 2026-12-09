import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * A single hand-drawn-looking line (a wave, a big loop, then a little loop) that draws
 * itself in from left to right the first time it scrolls into view.
 */
const PATH =
  'M0,128 C70,138 120,66 205,58 C290,50 318,104 338,146 C362,196 468,194 516,134 ' +
  'C552,90 544,36 503,42 C462,48 466,112 542,120 C620,128 702,96 780,100 ' +
  'C842,104 862,152 830,168 C794,184 776,122 830,106 C880,92 940,100 1000,94'

export default function DrawnLine({ className = '' }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  const [shown, setShown] = useState(false)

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
    <svg ref={ref} className={`drawn-line ${className}`} viewBox="0 0 1000 210" aria-hidden="true">
      <motion.path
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
  )
}
