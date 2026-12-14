import { motion } from 'framer-motion'
import coffee from './images/collage/coffee.webp'
import nature from './images/collage/nature.webp'
import fashion from './images/collage/fashion.webp'
import fruit from './images/collage/fruit.webp'

/**
 * A little sticker collage of things I love, in the spare space of the intro card.
 * Each sticker is placed by its centre across (`x`, in %), how far down its top sits (`top`, px), its height (`h`, in % of
 * the collage, but never more than `maxW` % of the card's width so nothing spills past the
 * edges) and its tilt. Later stickers sit on top of earlier ones.
 */
const STICKERS = [
  { title: 'nature', src: nature, alt: 'Arch-shaped sticker of a big oak tree in a summer meadow', x: 17, top: 14, h: 70, maxW: 44, rotate: 3 },
  { title: 'food', src: fruit, alt: 'Round sticker of a wooden bowl of fresh fruit', x: 86, top: 40, h: 54, maxW: 36, rotate: 5 },
  { title: 'coffee', src: coffee, alt: 'Sticker of an iced latte with a glass straw', x: 40, top: 12, h: 84, maxW: 56, rotate: -5 },
  { title: 'fashion', src: fashion, alt: 'Sticker of a hand holding burgundy slingback heels with bows', x: 62, top: 8, h: 80, maxW: 52, rotate: -4 },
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
            style={{ left: `${s.x}%`, top: s.top, height, zIndex: i + 1, rotate: s.rotate }}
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
