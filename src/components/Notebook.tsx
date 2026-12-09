import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import coverImg from './images/journal/cover.png'
import { addEntry, isShared, listEntries, MAX_MESSAGE, MAX_NAME, type Entry } from '../lib/guestbook'

const ENTRIES_PER_PAGE = 3
const COOLDOWN_MS = 60_000

interface Props {
  photo: string
  onClose: () => void
  onPhotos: () => void
  onPassions: () => void
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

/**
 * The "about me" journal on the desk: the cover swings open, then visitors flip through
 * pages: a hello page, a page to write their own entry, and everyone's entries.
 */
export default function Notebook({ photo, onClose, onPhotos, onPassions }: Props) {
  const [isPhone, setIsPhone] = useState(() => window.matchMedia('(max-width: 700px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 700px)')
    const on = () => setIsPhone(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  // guestbook
  const [entries, setEntries] = useState<Entry[]>([])
  const [loadError, setLoadError] = useState('')
  useEffect(() => {
    listEntries().then(setEntries).catch(e => setLoadError(String(e.message ?? e)))
  }, [])

  // the cover opens when the notebook first appears; visitors can flip back to it and open it again
  const [coverOpen, setCoverOpen] = useState(false)
  const [coverGone, setCoverGone] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setCoverOpen(true), 350)
    return () => window.clearTimeout(t)
  }, [])

  // while the cover swings, both it and the pages under it show; once it's fully open it's taken
  // away. A timer (not the animation's own "finished" event, which can go missing) decides this,
  // and clicks are never blocked by it: a click mid-swing just turns the cover round
  const COVER_MS = 900
  const [coverBusy, setCoverBusy] = useState(false)
  const firstCover = useRef(true)
  useEffect(() => {
    if (firstCover.current) { firstCover.current = false; return }
    setCoverBusy(true)
    const t = window.setTimeout(() => { setCoverBusy(false); if (coverOpen) setCoverGone(true) }, COVER_MS)
    return () => window.clearTimeout(t)
  }, [coverOpen])

  // ── pages ──
  const entryPages = useMemo(() => {
    const out: Entry[][] = []
    for (let i = 0; i < entries.length; i += ENTRIES_PER_PAGE) out.push(entries.slice(i, i + ENTRIES_PER_PAGE))
    return out.length ? out : [[]]
  }, [entries])

  const WRITE_PAGE = 2
  const pages: ReactNode[] = [
    <HelloPage key="hello" photo={photo} />,
    <AboutPage key="about" onPhotos={onPhotos} onPassions={onPassions} />,
    <WritePage key="write" onSaved={saved} />,
    ...entryPages.map((list, i) => (
      <EntriesPage key={`entries-${i}`} entries={list} first={i === 0} loadError={i === 0 ? loadError : ''} />
    )),
  ]
  if (!isPhone && pages.length % 2) pages.push(<BlankPage key="blank" />)

  const step = isPhone ? 1 : 2
  const [at, setAt] = useState(0)             // index of the first visible page
  const [turn, setTurn] = useState<0 | 1 | -1>(0)
  // on a spread the cover is its own state; on a phone it's simply page -1
  const onCover = isPhone ? at === -1 : !coverOpen
  const canPrev = isPhone ? at > -1 : at > 0 || coverOpen
  const canNext = onCover || at + step < pages.length

  function openCover() { setCoverOpen(true) }
  function closeCover() {
    setCoverGone(false)                                  // show the cover again, still lying open on the left
    requestAnimationFrame(() => setCoverOpen(false))     // then swing it shut
  }

  function go(dir: 1 | -1) {
    if (turn || (dir === 1 && !canNext) || (dir === -1 && !canPrev)) return
    if (isPhone) { setAt(a => a + dir); return }
    if (dir === 1 && !coverOpen) return openCover()
    if (dir === -1 && at === 0) return closeCover()
    setTurn(dir)
  }
  function finishTurn() {
    setAt(a => a + turn * 2)
    setTurn(0)
  }

  function saved(entry: Entry) {
    setEntries(list => [entry, ...list])
    // the newest entry goes at the top of the first entries page: on a spread that's already
    // showing next to the form; on a phone, slide to it
    if (isPhone) window.setTimeout(() => setAt(WRITE_PAGE + 1), 600)
  }

  // arrow keys flip pages
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input, textarea')) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const page = (i: number) => pages[i] ?? <BlankPage />
  if (at >= pages.length) setAt(Math.max(0, pages.length - step))

  // ── phone: one page at a time ──
  if (isPhone) {
    return (
      <motion.div
        className="nb nb--phone"
        role="dialog"
        aria-modal="true"
        aria-label="My journal"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.96 }}
        onClick={e => e.stopPropagation()}
      >
        <button type="button" className="nb-close" aria-label="Close" onClick={onClose}>×</button>
        <div className="nb-page nb-page--single">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={at}
              className="nb-page-inner"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.22 }}
            >
              {at === -1 ? <CoverFace onOpen={() => go(1)} /> : page(at)}
            </motion.div>
          </AnimatePresence>
        </div>
        <Nav at={at} total={pages.length} step={1} canPrev={canPrev} canNext={canNext} go={go} onCover={onCover} />
      </motion.div>
    )
  }

  // ── desktop: a two-page spread with real page turns ──
  // while a page turns, the pages underneath already show where we're going
  const leftIdx = turn === -1 ? at - 2 : at
  const rightIdx = turn === 1 ? at + 3 : at + 1

  return (
    <motion.div
      className="nb"
      role="dialog"
      aria-modal="true"
      aria-label="My journal"
      initial={{ opacity: 0, y: 30, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 30, scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      onClick={e => e.stopPropagation()}
    >
      {/* only the book slides (so the closed cover sits centred); the arrows below stay put */}
      <motion.div
        className={`nb-spread${!coverOpen && !coverBusy ? ' nb-spread--closed' : ''}`}
        initial={{ x: '-25%' }}
        animate={{ x: coverOpen ? '0%' : '-25%' }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      >
        <button type="button" className="nb-close" aria-label="Close" onClick={onClose}>×</button>
        <div className="nb-page nb-page--left" style={{ visibility: coverGone ? 'visible' : 'hidden' }}>{page(leftIdx)}</div>
        {/* hidden while the book is shut, so no paper peeks out around the cover */}
        <div className="nb-page nb-page--right" style={{ visibility: coverOpen || coverBusy ? 'visible' : 'hidden' }}>{page(rightIdx)}</div>
        <div className="nb-spine" aria-hidden="true" />

        {/* the cover: swings open to the left, its inside becomes the left page */}
        <motion.div
          className="nb-sheet nb-sheet--cover"
          initial={false}
          animate={{ rotateY: coverOpen ? -180 : 0 }}
          transition={{ duration: COVER_MS / 1000, ease: [0.45, 0.05, 0.25, 1] }}
          style={{ display: coverGone ? 'none' : undefined, pointerEvents: coverOpen ? 'none' : 'auto' }}
        >
          <div className="nb-face nb-face--front"><CoverFace onOpen={() => go(1)} /></div>
          <div className="nb-face nb-face--back nb-page">{page(0)}</div>
        </motion.div>

        {/* a page being turned */}
        {turn !== 0 && (
          <motion.div
            key={`${at}-${turn}`}
            className={`nb-sheet ${turn === 1 ? 'nb-sheet--right' : 'nb-sheet--left'}`}
            aria-hidden="true"
            initial={{ rotateY: 0 }}
            animate={{ rotateY: turn === 1 ? -180 : 180 }}
            transition={{ duration: 0.7, ease: [0.45, 0.05, 0.25, 1] }}
            onAnimationComplete={finishTurn}
          >
            <div className="nb-face nb-face--front nb-page">{page(turn === 1 ? at + 1 : at)}</div>
            <div className="nb-face nb-face--back nb-page">{page(turn === 1 ? at + 2 : at - 1)}</div>
          </motion.div>
        )}
      </motion.div>

      <Nav at={at} total={pages.length} step={2} canPrev={canPrev} canNext={canNext} go={go} onCover={onCover} />
      {!isShared && <p className="nb-note">Entries are saved on this device until the shared guestbook is connected.</p>}
    </motion.div>
  )
}

function Nav({ at, total, step, canPrev, canNext, go, onCover }: {
  at: number; total: number; step: number; canPrev: boolean; canNext: boolean; go: (d: 1 | -1) => void; onCover: boolean
}) {
  const spread = Math.floor(at / step) + 1
  const spreads = Math.ceil(total / step)
  return (
    <div className="nb-nav">
      <button type="button" className="nb-arrow" onClick={() => go(-1)} disabled={!canPrev} aria-label="Previous page">←</button>
      <span className="nb-count">{onCover ? 'cover' : `${spread} / ${spreads}`}</span>
      <button type="button" className="nb-arrow" onClick={() => go(1)} disabled={!canNext} aria-label="Next page">→</button>
    </div>
  )
}

/* ── pages ─────────────────────────────────────────────── */

function CoverFace({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" className="nb-cover" onClick={onOpen} aria-label="Open the journal">
      {/* a painted leather journal with a wrap strap; the strap's tail hangs past the left edge */}
      <img className="nb-cover-img" src={coverImg} alt="" draggable={false} />
    </button>
  )
}

function HelloPage({ photo }: { photo: string }) {
  return (
    <div className="nb-hello">
      <div className="nb-polaroid"><img src={photo} alt="Photo of Tiffany Ho" /></div>
      <h2 className="nb-hi">hi, it&rsquo;s me!</h2>
    </div>
  )
}

function AboutPage({ onPhotos, onPassions }: { onPhotos: () => void; onPassions: () => void }) {
  return (
    <div className="nb-about">
      <p className="nb-date">about me</p>
      <ul className="nb-lines">
        <li>SYDE @ UWaterloo · building at Rich Media</li>
        <li>Markham ↔ Waterloo</li>
        <li>into coffee, nature, health &amp; wellness</li>
      </ul>
      <p className="nb-hand">flip the page and leave me a note! →</p>
      <div className="nb-actions">
        <button type="button" className="nb-btn nb-btn--primary" onClick={onPhotos}>See photos →</button>
        <button type="button" className="nb-btn nb-btn--secondary" onClick={onPassions}>What I love →</button>
      </div>
    </div>
  )
}

function WritePage({ onSaved }: { onSaved: (e: Entry) => void }) {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [trap, setTrap] = useState('')          // hidden field: bots fill it, people don't
  const [state, setState] = useState<'idle' | 'saving' | 'done'>('idle')
  const [error, setError] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (trap) return
    const last = Number(localStorage.getItem('guestbook-last') ?? 0)
    if (Date.now() - last < COOLDOWN_MS) { setError('Give it a minute before writing another one!'); return }
    setState('saving'); setError('')
    try {
      const entry = await addEntry(name, message)
      try { localStorage.setItem('guestbook-last', String(Date.now())) } catch { /* ignore */ }
      setState('done'); setMessage('')
      onSaved(entry)
    } catch (err) {
      setState('idle'); setError(err instanceof Error ? err.message : 'Something went wrong')
    }
  }

  return (
    <form className="nb-write" onSubmit={submit}>
      <p className="nb-date">{formatDate(new Date().toISOString())}</p>
      <h3 className="nb-title">leave a journal entry</h3>
      <label className="nb-field">
        <span>your name</span>
        <input value={name} maxLength={MAX_NAME} onChange={e => setName(e.target.value)} placeholder="anonymous" />
      </label>
      <label className="nb-field nb-field--grow">
        <span>dear diary…</span>
        <textarea
          value={message}
          maxLength={MAX_MESSAGE}
          onChange={e => { setMessage(e.target.value); if (state === 'done') setState('idle') }}
          placeholder="say hi, share a book rec, tell me your favourite coffee order"
          required
        />
      </label>
      <input className="nb-trap" tabIndex={-1} autoComplete="off" value={trap} onChange={e => setTrap(e.target.value)} aria-hidden="true" />
      <div className="nb-write-foot">
        <span className="nb-left">{MAX_MESSAGE - message.length}</span>
        <button type="submit" className="nb-btn nb-btn--primary" disabled={state === 'saving' || !message.trim()}>
          {state === 'saving' ? 'Saving…' : 'Add entry'}
        </button>
      </div>
      {error && <p className="nb-error" role="alert">{error}</p>}
      {state === 'done' && !error && <p className="nb-thanks" role="status">thank you! ♡</p>}
    </form>
  )
}

function EntriesPage({ entries, first, loadError }: { entries: Entry[]; first: boolean; loadError: string }) {
  return (
    <div className="nb-entries">
      {first && <h3 className="nb-title">from visitors</h3>}
      {loadError && <p className="nb-error">{loadError}</p>}
      {!loadError && entries.length === 0 && <p className="nb-hand nb-empty">no entries yet… be the first!</p>}
      {entries.map(e => (
        <article key={e.id} className="nb-entry">
          <p className="nb-entry-msg">{e.message}</p>
          <p className="nb-entry-by">— {e.name || 'anonymous'}, {formatDate(e.created_at)}</p>
        </article>
      ))}
    </div>
  )
}

function BlankPage() {
  return <div className="nb-blank" aria-hidden="true" />
}
