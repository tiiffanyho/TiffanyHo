import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { passions } from '../../data/passions'

const DESIGN_WIDTH = 1000

// Stack higher pieces on top of lower ones, so each label (under its sticker)
// stays visible where stickers overlap.
const stackOrder = new Map(
  [...passions].sort((a, b) => b.y - a.y).map((p, i) => [p.title, i + 1]),
)

export default function Passions() {
  const boardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  // pieces are sized for a ~1000px board; shrink them on smaller boards
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const board = boardRef.current
    if (!board) return
    const update = () => setScale(Math.min(1, Math.max(0.55, board.clientWidth / DESIGN_WIDTH)))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(board)
    return () => ro.disconnect()
  }, [])

  return (
    <>
      <div className="ps-board" ref={boardRef} aria-label="Passions">
        {passions.map((p, i) => (
          <motion.div
            key={p.title}
            className="ps-item"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.width * scale,
              zIndex: hovered === p.title ? 50 : stackOrder.get(p.title),
            }}
            initial={{ opacity: 0, scale: 0.7, rotate: (p.rotate ?? 0) + (i % 2 ? 12 : -12) }}
            animate={{ opacity: 1, scale: 1, rotate: p.rotate ?? 0 }}
            transition={{ delay: 0.1 + i * 0.06, type: 'spring', stiffness: 240, damping: 18 }}
            whileHover={{ scale: 1.06, rotate: 0 }}
            onHoverStart={() => setHovered(p.title)}
            onHoverEnd={() => setHovered(h => (h === p.title ? null : h))}
          >
            {p.src ? (
              <img loading="lazy" decoding="async" className="ps-sticker" src={p.src} alt={p.title} draggable={false} />
            ) : (
              <span className="ps-sticker ps-emoji" style={{ fontSize: p.width * scale * 0.8 }} role="img" aria-label={p.title}>
                {p.emoji}
              </span>
            )}
            <span className="ps-label" style={{ fontSize: Math.max(18, 26 * scale) }}>{p.title}</span>
          </motion.div>
        ))}
      </div>
    </>
  )
}
