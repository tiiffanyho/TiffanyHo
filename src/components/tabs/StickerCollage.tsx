/**
 * The painted-sticker "my life" collage. Saved for later: it isn't shown right now
 * (Home uses the photo Gallery instead). To bring it back, render
 * <StickerCollage onBack={...} /> in Home.tsx in place of <Gallery />.
 */
import { useLayoutEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { lifestyleItems, type LifestyleItem } from '../../data/lifestyle'

const DESIGN_WIDTH = 1000

function Piece({ item }: { item: LifestyleItem }) {
  switch (item.kind) {
    case 'polaroid':
      return (
        <div className="lf-polaroid">
          <div className="lf-tape" />
          <div className="lf-polaroid-photo" style={{ background: item.src ? undefined : item.color }}>
            {item.src ? (
              <img src={item.src} alt={item.caption} draggable={false} />
            ) : (
              <span className="lf-polaroid-emoji" aria-hidden="true">{item.emoji}</span>
            )}
          </div>
          <p className="lf-polaroid-caption">{item.caption}</p>
        </div>
      )
    case 'sticky':
      return (
        <div className={`lf-sticky lf-sticky--${item.color}`}>
          <div className="lf-tape lf-tape--small" />
          <p>{item.text}</p>
        </div>
      )
    case 'receipt':
      return (
        <div className="lf-receipt">
          <p className="lf-receipt-title">{item.title}</p>
          <p className="lf-receipt-rule">- - - - - - - - - - - - - -</p>
          {item.lines.map(([label, qty]) => (
            <p className="lf-receipt-line" key={label}>
              <span>{label}</span>
              <span>{qty}</span>
            </p>
          ))}
          <p className="lf-receipt-rule">- - - - - - - - - - - - - -</p>
          <p className="lf-receipt-line lf-receipt-total">
            <span>{item.total[0]}</span>
            <span>{item.total[1]}</span>
          </p>
          <p className="lf-receipt-thanks">thank you, come again</p>
        </div>
      )
    case 'ticket':
      return (
        <div className="lf-ticket" style={{ background: item.color }}>
          <div className="lf-ticket-stub">
            <span>{item.top}</span>
          </div>
          <div className="lf-ticket-main">
            <p className="lf-ticket-title">{item.title}</p>
            <p className="lf-ticket-sub">{item.sub}</p>
          </div>
        </div>
      )
    case 'stamp':
      return (
        <div className="lf-stamp" style={{ borderColor: item.color, color: item.color }}>
          <span className="lf-stamp-emoji" aria-hidden="true">{item.emoji}</span>
          <span className="lf-stamp-text">{item.text}</span>
        </div>
      )
    case 'idcard':
      return (
        <div className="lf-idcard">
          <div className="lf-idcard-band">STUDENT</div>
          <div className="lf-idcard-body">
            <div className="lf-idcard-photo" aria-hidden={item.photo ? undefined : true}>
              {item.photo ? <img src={item.photo} alt={item.name} draggable={false} /> : 'TH'}
            </div>
            <div>
              <p className="lf-idcard-name">{item.name}</p>
              <p className="lf-idcard-line">{item.program}</p>
              <p className="lf-idcard-line">{item.school}</p>
              <p className="lf-idcard-year">{item.year}</p>
            </div>
          </div>
        </div>
      )
    case 'postcard':
      return (
        <div className="lf-postcard">
          <div className="lf-postcard-stamp" aria-hidden="true" />
          <p className="lf-postcard-label">greetings from</p>
          <p className="lf-postcard-route">{item.from}<br />→ {item.to}</p>
          <p className="lf-postcard-note">{item.note}</p>
        </div>
      )
    case 'pill':
      return <div className="lf-pill">{item.text}</div>
    case 'sticker':
      return (
        <div className="lf-sticker" style={{ fontSize: item.width * 0.8 }} aria-hidden="true">
          {item.emoji}
        </div>
      )
    case 'photocard':
      return (
        <div className="lf-photocard" role="img" aria-label={item.alt}>
          <img className="lf-photocard-card" src={item.card} alt="" draggable={false} />
          <img
            className="lf-photocard-photo"
            src={item.photo}
            alt=""
            draggable={false}
            style={{ left: `${item.box.x}%`, top: `${item.box.y}%`, width: `${item.box.w}%`, height: `${item.box.h}%` }}
          />
        </div>
      )
    case 'cutout':
      return <img className="lf-cutout" src={item.src} alt={item.alt} draggable={false} />
  }
}

export default function StickerCollage({ onBack }: { onBack: () => void }) {
  const boardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  // Pieces are designed for a ~1000px board; shrink them on smaller boards.
  const [scale, setScale] = useState(1)
  useLayoutEffect(() => {
    const board = boardRef.current
    if (!board) return
    const update = () => setScale(Math.min(1, Math.max(0.5, board.clientWidth / DESIGN_WIDTH)))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(board)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="lf-wrap">
      <button type="button" className="desk-back" onClick={onBack}>← back to my desk</button>
      <div className="lf-board" ref={boardRef}>
        <motion.div
          className="lf-title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          style={{ zoom: scale }}
        >
          <span className="lf-title-sub">a little bit of everything that makes me, me</span>
        </motion.div>
        {lifestyleItems.map((item, i) => (
          <motion.div
            key={item.id}
            className="lf-item"
            onHoverStart={() => setHovered(item.id)}
            onHoverEnd={() => setHovered(h => (h === item.id ? null : h))}
            initial={{ opacity: 0, scale: 0.7, rotate: (item.rotate ?? 0) + (i % 2 ? 14 : -14) }}
            animate={{ opacity: 1, scale: 1, rotate: item.rotate ?? 0 }}
            transition={{ delay: 0.15 + i * 0.05, type: 'spring', stiffness: 260, damping: 18 }}
            whileHover={{ scale: 1.05 }}
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              width: item.width ? item.width * scale : undefined,
              zIndex: hovered === item.id ? lifestyleItems.length + 1 : i + 1,
            }}
          >
            <div style={{ zoom: scale }}>
              <Piece item={item} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

