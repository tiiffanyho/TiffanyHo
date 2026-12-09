import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import deskLight from '../images/home/desk-light.avif'
import deskDuskMobile from '../images/home/desk-dusk-mobile.avif'
import deskNight from '../images/home/desk-night.avif'
import deskNightMobile from '../images/home/desk-night-mobile.avif'
import mePhoto from '../images/home/me.avif'

/** The polaroid in the "hi, it's me!" card. To swap it, import a different image above and point this at it. */
const ME_PHOTO = mePhoto
import { trips, wishlist, type TripPhoto } from '../../data/travel'
import { currentlyReading as book } from '../../data/reading'

type Point = [number, number]

interface Scene {
  src: string
  alt: string
  /** image size in px; all hotspot points are in these pixel coordinates */
  w: number
  h: number
  /** x range that must always stay visible (only the window edges may crop) */
  keepX1: number
  keepX2: number
  /** outline(s) of each clickable object, keyed by hotspot id (an object a painting doesn't show is left out) */
  shapes: Record<string, Point[][] | undefined>
}

export type DeskAction = 'projects' | 'experience' | 'passions' | 'travel' | 'life' | 'me'
type Action = DeskAction | 'theme' | 'shelf'

interface Hotspot {
  id: string
  object: string
  label: string
  action: Action
}

const rect = (x1: number, y1: number, x2: number, y2: number): Point[] => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]]

const HOTSPOTS: Hotspot[] = [
  { id: 'laptop', object: 'laptop', label: 'my projects', action: 'projects' },
  { id: 'book', object: 'open book', label: 'my passions', action: 'passions' },
  { id: 'stack', object: 'book stack', label: 'my experience', action: 'experience' },
  { id: 'chair', object: 'chair', label: 'me', action: 'me' },
  { id: 'globe', object: 'globe', label: 'traveling', action: 'travel' },
  { id: 'photos', object: 'photos', label: 'my life', action: 'life' },
  { id: 'lamp', object: 'lamp', label: 'lights', action: 'theme' },
  { id: 'shelf', object: 'bookshelf', label: 'my bookshelf', action: 'shelf' },
]

// Light-mode desk: wide painting for desktop, tall painting for phones.
const DAY_WIDE: Scene = {
  src: deskLight, alt: 'A painted desk by a window at dusk, with a laptop, books, a lamp, a globe and photos on the wall',
  w: 1376, h: 768, keepX1: 30, keepX2: 1150,
  // same framing as the night painting, so it shares the night outlines (defined below)
  get shapes() { return NIGHT_WIDE.shapes },
}
const DAY_TALL: Scene = {
  src: deskDuskMobile, alt: DAY_WIDE.alt,
  w: 900, h: 1600, keepX1: 0, keepX2: 900,
  shapes: {
    laptop: [[[500, 950], [668, 966], [660, 1080], [640, 1140], [420, 1135], [440, 1110], [490, 1075]]],
    book: [[[320, 1205], [400, 1160], [495, 1150], [560, 1165], [612, 1175], [608, 1220], [560, 1265], [480, 1270], [400, 1245], [322, 1225]]],
    stack: [[[815, 1145], [900, 1140], [900, 1345], [860, 1340], [770, 1305], [768, 1270], [800, 1240], [815, 1200]]],
    chair: [[[20, 1045], [140, 1035], [270, 1055], [290, 1110], [305, 1250], [320, 1320], [430, 1345], [545, 1385], [570, 1420], [560, 1520], [540, 1600], [60, 1600], [40, 1400], [25, 1200]]],
    globe: [[[293, 856], [315, 862], [325, 885], [318, 905], [300, 915], [302, 935], [310, 942], [280, 942], [285, 935], [287, 915], [270, 905], [262, 885], [270, 864]]],
    photos: [rect(120, 282, 188, 445), rect(138, 458, 252, 640), rect(50, 550, 132, 722), rect(150, 658, 232, 740)],
    lamp: [[[380, 785], [430, 785], [468, 840], [410, 845], [410, 1015], [438, 1022], [438, 1036], [372, 1036], [372, 1022], [400, 1015], [400, 845], [342, 840]]],
  },
}

// Night desk (dark mode), same objects outlined on the night paintings.
const NIGHT_WIDE: Scene = {
  src: deskNight, alt: 'A painted desk by a window at night, with the city lit up, a glowing lamp, a laptop, books, a globe and photos on the wall',
  w: 1376, h: 768, keepX1: 30, keepX2: 1150,
  shapes: {
    laptop: [[[712, 433], [800, 440], [796, 502], [782, 528], [665, 526], [690, 502], [705, 497]]],
    book: [[[612, 555], [640, 530], [680, 527], [720, 535], [765, 550], [770, 560], [740, 597], [700, 585], [650, 572], [612, 567]]],
    stack: [[[890, 535], [970, 545], [980, 580], [978, 620], [960, 650], [890, 640], [855, 620], [857, 580], [880, 555]]],
    chair: [[[460, 492], [470, 486], [520, 487], [580, 491], [588, 498], [595, 520], [601, 560], [608, 600], [617, 621], [690, 623], [736, 651], [747, 690], [740, 720], [712, 768], [462, 768], [461, 700], [457, 640], [454, 560], [455, 505]]],
    globe: [[[596, 383], [610, 388], [615, 403], [608, 418], [602, 422], [604, 430], [588, 430], [590, 422], [582, 416], [578, 402], [583, 388]]],
    photos: [
      rect(172, 207, 212, 265), rect(228, 203, 278, 243), rect(285, 160, 340, 243), rect(352, 233, 385, 283), rect(209, 258, 255, 328),
      rect(288, 330, 338, 368), rect(500, 115, 540, 186), rect(512, 195, 572, 275), rect(463, 233, 505, 318), rect(515, 288, 560, 327),
    ],
    lamp: [[[645, 330], [668, 330], [692, 372], [662, 377], [661, 462], [676, 466], [674, 474], [638, 474], [637, 464], [652, 460], [652, 377], [621, 373]]],
    // just the books on top of the bookshelf; the tall phone paintings have none, so there it's in the (i) list
    shelf: [[[150, 522], [165, 507], [238, 505], [244, 462], [300, 442], [330, 428], [372, 428], [400, 442], [440, 442], [452, 470], [452, 522], [400, 535], [330, 550], [262, 560], [245, 572], [200, 582], [155, 577], [146, 548]]],
  },
}
const NIGHT_TALL: Scene = {
  src: deskNightMobile, alt: NIGHT_WIDE.alt,
  w: 900, h: 1600, keepX1: 0, keepX2: 900,
  shapes: {
    laptop: [[[500, 908], [680, 925], [672, 1040], [650, 1095], [405, 1090], [440, 1060], [485, 1040]]],
    book: [[[280, 1110], [360, 1085], [450, 1090], [535, 1118], [618, 1160], [605, 1205], [555, 1255], [470, 1245], [370, 1215], [285, 1165]]],
    stack: [[[830, 1185], [900, 1180], [900, 1340], [860, 1335], [795, 1300], [790, 1260], [815, 1230], [825, 1200]]],
    chair: [[[0, 1010], [120, 1000], [230, 1020], [255, 1050], [280, 1150], [300, 1310], [420, 1340], [550, 1370], [570, 1420], [565, 1520], [540, 1600], [0, 1600]]],
    globe: [[[265, 805], [288, 812], [298, 835], [290, 858], [272, 866], [275, 885], [285, 893], [245, 893], [255, 885], [258, 866], [240, 858], [232, 835], [242, 812]]],
    photos: [rect(72, 245, 148, 390), rect(95, 410, 220, 585), rect(0, 495, 85, 665), rect(105, 605, 195, 690)],
    lamp: [[[360, 688], [400, 688], [452, 782], [392, 792], [392, 972], [425, 980], [425, 996], [350, 996], [350, 980], [383, 972], [383, 792], [318, 790]]],
  },
}

function bbox(points: Point[]) {
  const xs = points.map(p => p[0])
  const ys = points.map(p => p[1])
  const x = Math.min(...xs), y = Math.min(...ys)
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y }
}

function clipFor(points: Point[]) {
  const b = bbox(points)
  return `polygon(${points.map(([px, py]) => `${((px - b.x) / b.w) * 100}% ${((py - b.y) / b.h) * 100}%`).join(', ')})`
}

function boxStyle(points: Point[], sc: Scene) {
  const b = bbox(points)
  return {
    left: `${(b.x / sc.w) * 100}%`,
    top: `${(b.y / sc.h) * 100}%`,
    width: `${(b.w / sc.w) * 100}%`,
    height: `${(b.h / sc.h) * 100}%`,
  }
}

function Cutout({ points, active, sc }: { points: Point[]; active: boolean; sc: Scene }) {
  const b = bbox(points)
  return (
    <motion.div
      className="desk-cutout"
      style={boxStyle(points, sc)}
      animate={active ? { scale: 1.1, y: -4 } : { scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
      data-active={active || undefined}
    >
      <div className="desk-cutout-clip" style={{ clipPath: clipFor(points) }}>
        <img
          src={sc.src}
          alt=""
          draggable={false}
          style={{
            width: `${(sc.w / b.w) * 100}%`,
            height: `${(sc.h / b.h) * 100}%`,
            left: `${(-b.x / b.w) * 100}%`,
            top: `${(-b.y / b.h) * 100}%`,
          }}
        />
      </div>
    </motion.div>
  )
}

interface Props {
  onAction: (a: DeskAction) => void
  /** dark mode shows the night painting; clicking the lamp flips it */
  dark: boolean
  onToggleTheme: () => void
}

export default function DeskScene({ onAction, dark, onToggleTheme }: Props) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  // a short grace period on leave, so the mouse can move from an object up onto its label
  const leaveTimer = useRef<number | undefined>(undefined)
  const enter = (id: string) => { window.clearTimeout(leaveTimer.current); setHovered(id) }
  const leave = (id: string) => {
    window.clearTimeout(leaveTimer.current)
    leaveTimer.current = window.setTimeout(() => setHovered(cur => (cur === id ? null : cur)), 160)
  }
  const [infoOpen, setInfoOpen] = useState(false)
  const [popup, setPopup] = useState<'me' | 'travel' | 'shelf' | null>(null)
  const [tripIdx, setTripIdx] = useState(0)
  const [zoomed, setZoomed] = useState<TripPhoto | null>(null)
  const meOpen = popup === 'me'
  const travelOpen = popup === 'travel'
  const shelfOpen = popup === 'shelf'
  const setMeOpen = (open: boolean) => setPopup(open ? 'me' : null)

  // Escape closes whichever card is open (an open zoomed photo first)
  useEffect(() => {
    if (!popup) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (zoomed) setZoomed(null)
      else setPopup(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [popup, zoomed])

  function act(a: Action) {
    if (a === 'theme') return onToggleTheme()
    if (a === 'me' || a === 'travel' || a === 'shelf') return setPopup(a)
    setPopup(null)
    onAction(a)
  }

  // phones get the tall painting
  const [isPhone, setIsPhone] = useState(() => window.matchMedia('(max-width: 760px)').matches)
  useLayoutEffect(() => {
    const mq = window.matchMedia('(max-width: 760px)')
    const onChange = () => setIsPhone(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  const day = isPhone ? DAY_TALL : DAY_WIDE
  const night = isPhone ? NIGHT_TALL : NIGHT_WIDE
  const sc = dark ? night : day
  // the other painting only downloads once it's likely needed (lamp hovered/focused, or already dark)
  const [warm, setWarm] = useState(dark)
  if (dark && !warm) setWarm(true)
  const shapesFor = (h: Hotspot) => sc.shapes[h.id] ?? []
  const labelFor = (h: Hotspot) => (h.action === 'theme' ? (dark ? 'day mode' : 'night mode') : h.label)

  // Fill the box as much as possible while keeping the whole desk area in view;
  // any leftover space shows a soft, blurred copy of the painting.
  const [stage, setStage] = useState({ w: 0, h: 0, x: 0, y: 0 })
  useLayoutEffect(() => {
    const box = boxRef.current
    if (!box) return
    const update = () => {
      const bw = box.clientWidth, bh = box.clientHeight
      const cover = Math.max(bw / sc.w, bh / sc.h)
      const scale = Math.min(cover, bw / (sc.keepX2 - sc.keepX1))
      const w = sc.w * scale, h = sc.h * scale
      const mid = ((sc.keepX1 + sc.keepX2) / 2) * scale
      const x = Math.min(0, Math.max(bw - w, bw / 2 - mid))
      setStage({ w, h, x, y: (bh - h) / 2 })
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(box)
    return () => ro.disconnect()
  }, [sc])

  return (
    <div className="desk-box" ref={boxRef} style={isPhone ? { aspectRatio: `${sc.w} / ${sc.h}` } : undefined}>
      <img className="desk-backdrop" src={sc.src} alt="" aria-hidden="true" draggable={false} />
      <div className="desk-scene" style={{ width: stage.w, height: stage.h, left: stage.x, top: stage.y }}>
        {/* both paintings stay mounted so the lamp cross-fades between them */}
        {[day, night].filter(s => s === sc || warm).map(s => (
          <img
            key={s.src}
            className="desk-bg"
            src={s.src}
            alt={s === sc ? s.alt : ''}
            aria-hidden={s === sc ? undefined : true}
            style={{ opacity: s === sc ? 1 : 0 }}
            draggable={false}
          />
        ))}

        {HOTSPOTS.map(h => {
          const active = hovered === h.id
          const shapes = shapesFor(h)
          if (!shapes.length) return null
          const all = bbox(shapes.flat())
          const tagX = all.x + all.w / 2
          return (
            <div key={h.id}>
              {shapes.map((pts, i) => <Cutout key={i} points={pts} active={active} sc={sc} />)}
              {shapes.map((pts, i) => (
                <button
                  key={`hit-${i}`}
                  type="button"
                  className="desk-hit"
                  aria-label={`${h.object}: ${labelFor(h)}`}
                  style={{ ...boxStyle(pts, sc), clipPath: clipFor(pts) }}
                  onMouseEnter={() => { enter(h.id); if (h.action === 'theme') setWarm(true) }}
                  onMouseLeave={() => leave(h.id)}
                  onPointerDown={() => h.action === 'theme' && setWarm(true)}
                  onFocus={() => { setHovered(h.id); if (h.action === 'theme') setWarm(true) }}
                  onBlur={() => setHovered(cur => (cur === h.id ? null : cur))}
                  onClick={() => act(h.action)}
                />
              ))}
              <motion.span
                className="desk-tag"
                style={{
                  left: `${(tagX / sc.w) * 100}%`,
                  top: `${(all.y / sc.h) * 100}%`,
                  // keep tags near the left edge inside the picture
                  translate: tagX < sc.w * 0.15 ? '-15% -100%' : undefined,
                  // the label is clickable too, while it's showing
                  pointerEvents: active ? 'auto' : 'none',
                  cursor: 'pointer',
                }}
                aria-hidden="true"
                onMouseEnter={() => enter(h.id)}
                onMouseLeave={() => leave(h.id)}
                onClick={() => act(h.action)}
                initial={false}
                animate={active ? { opacity: 1, y: -10 } : { opacity: 0, y: 0 }}
                transition={{ duration: 0.18 }}
              >
                {labelFor(h)} →
              </motion.span>
            </div>
          )
        })}
      </div>

      {/* the chair opens a little "about me" card; it covers the whole page, not just the painting */}
      {createPortal(<AnimatePresence>
        {meOpen && (
          <motion.div
            className="desk-me-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMeOpen(false)}
          >
            <motion.div
              className="desk-me"
              role="dialog"
              aria-modal="true"
              aria-label="About me"
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              onClick={e => e.stopPropagation()}
            >
              <button type="button" className="desk-me-close" aria-label="Close" onClick={() => setMeOpen(false)}>×</button>
              <div className="desk-me-photo"><img src={ME_PHOTO} alt="Photo of Tiffany Ho" /></div>
              <div className="desk-me-body">
                <h2 className="desk-me-hi">hi, it&rsquo;s me!</h2>
                <ul className="desk-me-facts">
                  <li>SYDE @ UWaterloo · building at Rich Media</li>
                  <li>Markham ↔ Waterloo</li>
                  <li>into coffee, nature, health &amp; wellness</li>
                </ul>
                <div className="desk-me-actions">
                  <button type="button" className="desk-me-btn desk-me-btn--primary" onClick={() => act('life')}>See photos →</button>
                  <button type="button" className="desk-me-btn desk-me-btn--secondary" onClick={() => act('passions')}>What I love →</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}

      {/* the bookshelf opens what I'm reading right now */}
      {createPortal(<AnimatePresence>
        {shelfOpen && (
          <motion.div
            className="desk-me-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPopup(null)}
          >
            <motion.div
              className="desk-me desk-shelf"
              role="dialog"
              aria-modal="true"
              aria-label="My bookshelf"
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              onClick={e => e.stopPropagation()}
            >
              <button type="button" className="desk-me-close" aria-label="Close" onClick={() => setPopup(null)}>×</button>
              <div className="rd-book desk-shelf-book">
                {book.cover
                  ? <img src={book.cover} alt={`Cover of ${book.title} by ${book.author}`} />
                  : <span className="rd-cover" style={{ background: book.color }}><span className="rd-cover-title">{book.title}</span></span>}
              </div>
              <div className="desk-me-body">
                <h2 className="desk-me-hi">my bookshelf</h2>
                <p className="rd-kicker">currently reading</p>
                <p className="desk-shelf-title">{book.title}</p>
                <p className="desk-shelf-author">{book.author}</p>
                {book.link && (
                  <a className="desk-me-btn desk-me-btn--secondary desk-shelf-link" href={book.link} target="_blank" rel="noreferrer">More about it →</a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}

      {/* the globe opens a "traveling" postcard, also over the whole page */}
      {createPortal(<AnimatePresence>
        {travelOpen && (
          <motion.div
            className="desk-me-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setPopup(null); setZoomed(null) }}
          >
            <motion.div
              className="desk-me desk-travel"
              role="dialog"
              aria-modal="true"
              aria-label="Traveling"
              initial={{ opacity: 0, y: 20, rotate: 4, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, rotate: 1, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              onClick={e => e.stopPropagation()}
            >
              <button type="button" className="desk-me-close" aria-label="Close" onClick={() => setPopup(null)}>×</button>
              <div className="desk-travel-head">
                <p className="desk-me-hi">places I&rsquo;ve been</p>
                <p className="desk-me-name">Traveling</p>
              </div>
              <div className="desk-travel-tabs" role="tablist" aria-label="Trips">
                {trips.map((t, i) => (
                  <button
                    key={t.place}
                    type="button"
                    role="tab"
                    aria-selected={i === tripIdx}
                    className={`desk-travel-tab${i === tripIdx ? ' is-active' : ''}`}
                    onClick={() => setTripIdx(i)}
                  >
                    {t.place}
                  </button>
                ))}
              </div>
              {trips[tripIdx] && (
                <div className="desk-travel-trip" role="tabpanel" aria-label={trips[tripIdx].place}>
                  {(trips[tripIdx].when || trips[tripIdx].note) && (
                    <p className="desk-travel-note">
                      {trips[tripIdx].when && <span className="desk-travel-when">{trips[tripIdx].when} </span>}
                      {trips[tripIdx].note}
                    </p>
                  )}
                  <div className={`desk-travel-photos${trips[tripIdx].photos.length <= 4 ? ' desk-travel-photos--few' : ''}`} key={tripIdx}>
                    {trips[tripIdx].photos.map((ph, i) => (
                      <motion.button
                        key={ph.src}
                        type="button"
                        className="desk-travel-photo"
                        style={{ aspectRatio: ph.ratio }}
                        onClick={() => setZoomed(ph)}
                        aria-label={`open photo: ${ph.alt}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        <img src={ph.src} alt={ph.alt} loading="lazy" draggable={false} />
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
              {wishlist.length > 0 && (
                <p className="desk-travel-wish"><b>next on the list:</b> {wishlist.join(' · ')}</p>
              )}
            </motion.div>
            <AnimatePresence>
              {zoomed && (
                <motion.div
                  className="desk-travel-zoom"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={e => { e.stopPropagation(); setZoomed(null) }}
                >
                  <img src={zoomed.src} alt={zoomed.alt} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>, document.body)}

      {/* legend, tucked behind an "i" button */}
      <div
        className="desk-info"
        onMouseEnter={() => setInfoOpen(true)}
        onMouseLeave={() => setInfoOpen(false)}
      >
        <AnimatePresence>
          {infoOpen && (
            <motion.div
              className="desk-legend"
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.18 }}
            >
              <p className="desk-legend-title">welcome to my desk</p>
              <p className="desk-legend-sub">everything here is clickable</p>
              <ul>
                {HOTSPOTS.map(h => (
                  <li key={h.id}>
                    <button
                      type="button"
                      onClick={() => act(h.action)}
                      onMouseEnter={() => setHovered(h.id)}
                      onMouseLeave={() => setHovered(cur => (cur === h.id ? null : cur))}
                    >
                      <b>{h.object}</b> → {labelFor(h)}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          type="button"
          className="desk-info-btn"
          aria-label="What can I click?"
          aria-expanded={infoOpen}
          onClick={() => setInfoOpen(o => !o)}
        >
          i
        </button>
      </div>
    </div>
  )
}
