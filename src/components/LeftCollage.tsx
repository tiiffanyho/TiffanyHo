import { motion } from 'framer-motion'
import coffee from './images/collage/coffee.jpg'
import nature from './images/collage/nature.jpg'
import fashion from './images/collage/fashion.jpg'

/**
 * A little collage of things I love, in the spare space of the intro card.
 * Each piece is placed by where its centre sits across the card (`x`, in %), how tall it is
 * relative to the collage (`h`, in %, but never more than `maxW` % of the card's width so it
 * can't spill past the edges), a small nudge down (`dy`, px) and its tilt.
 * The group is centred in whatever space is free. Stacking follows the order here.
 */
const PIECES = [
  { title: 'coffee', src: coffee, alt: 'Gouache painting of an iced latte on a café table', x: 21, dy: 4, h: 74, maxW: 52, rotate: -6 },
  { title: 'fashion', src: fashion, alt: 'Painting of a hand holding burgundy slingback heels with bows', x: 79, dy: 10, h: 74, maxW: 52, rotate: 5 },
  { title: 'nature', src: nature, alt: 'Painting of a big oak tree in a summer meadow', x: 50, dy: -4, h: 88, maxW: 64, rotate: 2 },
]

export default function LeftCollage() {
  return (
    <div className="lc" aria-label="Things I love">
      {PIECES.map((p, i) => {
        const height = `min(${p.h}cqh, ${p.maxW}cqw)`
        return (
        <motion.figure
          key={p.title}
          className="lc-piece"
          style={{ left: `${p.x}%`, top: `calc(50% - ${height} / 2 + ${p.dy}px)`, height, zIndex: i + 1 }}
          initial={{ opacity: 0, y: 12, rotate: p.rotate + (i % 2 ? 8 : -8) }}
          animate={{ opacity: 1, y: 0, rotate: p.rotate }}
          transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 220, damping: 18 }}
          whileHover={{ scale: 1.08, rotate: 0, zIndex: 10 }}
        >
          <img src={p.src} alt={p.alt} draggable={false} />
          <figcaption>{p.title}</figcaption>
        </motion.figure>
        )
      })}
    </div>
  )
}
