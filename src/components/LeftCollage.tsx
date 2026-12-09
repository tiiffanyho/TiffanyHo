import { motion } from 'framer-motion'
import coffee from './images/collage/coffee.png'
import nature from './images/collage/nature.png'
import fashion from './images/collage/fashion.png'
import fruit from './images/collage/fruit.png'

/**
 * A little sticker collage of things I love, in the spare space of the intro card.
 * Each sticker is placed by its centre (`x`, `y`, in % of the collage), its height (`h`, in % of
 * the collage, but never more than `maxW` % of the card's width so nothing spills past the
 * edges) and its tilt. Later stickers sit on top of earlier ones.
 */
const STICKERS = [
  { title: 'coffee', src: coffee, alt: 'Sticker of an iced latte with a glass straw', x: 15, y: 44, h: 70, maxW: 58, rotate: -5 },
  { title: 'fruit', src: fruit, alt: 'Round sticker of a wooden bowl of fresh fruit', x: 86, y: 76, h: 38, maxW: 30, rotate: 6 },
  { title: 'nature', src: nature, alt: 'Arch-shaped sticker of a big oak tree in a summer meadow', x: 40, y: 38, h: 72, maxW: 60, rotate: 3 },
  { title: 'fashion', src: fashion, alt: 'Sticker of a hand holding burgundy slingback heels with bows', x: 65, y: 40, h: 64, maxW: 54, rotate: -4 },
]

export default function LeftCollage() {
  return (
    <div className="lc" aria-label="Things I love">
      {STICKERS.map((s, i) => {
        const height = `min(${s.h}cqh, ${s.maxW}cqw)`
        return (
          <motion.figure
            key={s.title}
            className="lc-piece"
            style={{ left: `${s.x}%`, top: `calc(${s.y}% - ${height} / 2)`, height, zIndex: i + 1, rotate: s.rotate }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.08, duration: 0.4 }}
          >
            <img src={s.src} alt={s.alt} draggable={false} />
            <figcaption>{s.title}</figcaption>
          </motion.figure>
        )
      })}
    </div>
  )
}
