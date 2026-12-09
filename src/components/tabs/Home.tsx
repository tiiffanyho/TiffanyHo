import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import DeskScene, { type DeskAction } from './DeskScene'
import { gallery, type GalleryPhoto } from '../../data/gallery'

/** VSCO-style photo feed: soft film-toned photos in a masonry grid, tap one to open it. */
function Gallery({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState<GalleryPhoto | null>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="vs-wrap">
      <button type="button" className="desk-back" onClick={onBack}>← back to my desk</button>
      <header className="vs-head">
        <p className="vs-handle">tiffany ho</p>
        <p className="vs-sub">a little bit of everything that makes me, me</p>
      </header>

      <div className="vs-grid">
        {gallery.map((p, i) => (
          <motion.figure
            key={p.id}
            className="vs-item"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i, duration: 0.5, ease: 'easeOut' }}
          >
            <button
              type="button"
              className="vs-photo"
              style={{ aspectRatio: p.ratio }}
              onClick={() => p.src && setOpen(p)}
              aria-label={p.src ? `open photo: ${p.caption}` : 'photo coming soon'}
              disabled={!p.src}
            >
              {p.src ? (
                <img src={p.src} alt={p.caption} loading="lazy" draggable={false} />
              ) : (
                <span className="vs-placeholder" style={{ background: p.tone }} aria-hidden="true" />
              )}
            </button>
            <figcaption className="vs-caption">
              <span>{p.caption}</span>
              {p.meta && <span className="vs-meta">{p.meta}</span>}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="vs-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={open.caption}
            onClick={() => setOpen(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.figure
              className="vs-lightbox-inner"
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              onClick={e => e.stopPropagation()}
            >
              <img src={open.src} alt={open.caption} />
              <figcaption className="vs-caption">
                <span>{open.caption}</span>
                {open.meta && <span className="vs-meta">{open.meta}</span>}
              </figcaption>
            </motion.figure>
            <button type="button" className="vs-close" onClick={() => setOpen(null)} aria-label="close">×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

interface HomeProps {
  onNavigate: (tab: string) => void
  dark: boolean
  onToggleTheme: () => void
}

export default function Home({ onNavigate, dark, onToggleTheme }: HomeProps) {
  const [view, setView] = useState<'desk' | 'life'>('desk')

  function handle(action: DeskAction) {
    if (action === 'life') return setView('life')
    // the chair ("me →") goes to the About Me tab
    onNavigate(action === 'me' ? 'about' : action)
  }

  return (
    <AnimatePresence mode="wait">
      {view === 'desk' ? (
        <motion.div
          key="desk"
          className="desk-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <DeskScene onAction={handle} dark={dark} onToggleTheme={onToggleTheme} />
        </motion.div>
      ) : (
        <motion.div
          key="life"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25 }}
          style={{ height: '100%' }}
        >
          <Gallery onBack={() => setView('desk')} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
