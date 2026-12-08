import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import deskLight from '../images/home/desk-light.jpg'
import deskMobile from '../images/home/desk-mobile.jpg'
import deskNight from '../images/home/desk-night.jpg'
import deskNightMobile from '../images/home/desk-night-mobile.jpg'
import mePhoto from '../images/home/me.jpg'
import { trips, wishlist, type TripPhoto } from '../../data/travel'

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
  /** outline(s) of each clickable object, keyed by hotspot id */
  shapes: Record<string, Point[][]>
}

export type DeskAction = 'projects' | 'experience' | 'passions' | 'travel' | 'life' | 'me'
type Action = DeskAction | 'theme'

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
]

// Light-mode desk: wide painting for desktop, tall painting for phones.
const DAY_WIDE: Scene = {
  src: deskLight, alt: 'A painted desk by a window at dusk, with a laptop, books, a lamp, a globe and photos on the wall',
  w: 1376, h: 768, keepX1: 30, keepX2: 1150,
  // same framing as the night painting, so it shares the night outlines (defined below)
  get shapes() { return NIGHT_WIDE.shapes },
}
const DAY_TALL: Scene = {
  src: deskMobile, alt: DAY_WIDE.alt,
  w: 768, h: 1157, keepX1: 0, keepX2: 768,
  shapes: {
    laptop: [[[318, 629], [482, 641], [470, 751], [452, 801], [255, 778], [272, 744], [318, 741]]],
    book: [[[165, 808], [255, 789], [330, 794], [400, 786], [425, 816], [395, 856], [355, 891], [270, 876], [165, 846]]],
    stack: [[[610, 791], [700, 781], [762, 801], [760, 856], [745, 906], [700, 958], [600, 936], [565, 906], [568, 871], [595, 836]]],
    chair: [[[0, 711], [60, 701], [125, 708], [140, 766], [160, 896], [180, 921], [330, 946], [380, 976], [420, 1006], [400, 1056], [370, 1096], [350, 1156], [0, 1156]]],
    globe: [[[150, 556], [171, 564], [178, 586], [169, 604], [160, 610], [162, 620], [138, 620], [140, 610], [130, 602], [123, 584], [130, 564]]],
    photos: [rect(0, 151, 53, 255), rect(2, 270, 108, 392), rect(11, 410, 91, 470)],
    lamp: [[[238, 485], [262, 485], [306, 540], [256, 544], [255, 670], [280, 676], [280, 696], [222, 696], [222, 676], [245, 670], [244, 544], [194, 538]]],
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
    chair: [[[452, 480], [585, 492], [598, 545], [612, 615], [690, 622], [742, 650], [748, 690], [735, 720], [705, 768], [455, 768], [445, 620], [447, 520]]],
    globe: [[[596, 383], [610, 388], [615, 403], [608, 418], [602, 422], [604, 430], [588, 430], [590, 422], [582, 416], [578, 402], [583, 388]]],
    photos: [
      rect(172, 207, 212, 265), rect(228, 203, 278, 243), rect(285, 160, 340, 243), rect(352, 233, 385, 283), rect(209, 258, 255, 328),
      rect(288, 330, 338, 368), rect(500, 115, 540, 186), rect(512, 195, 572, 275), rect(463, 233, 505, 318), rect(515, 288, 560, 327),
    ],
    lamp: [[[645, 330], [668, 330], [692, 372], [662, 377], [661, 462], [676, 466], [674, 474], [638, 474], [637, 464], [652, 460], [652, 377], [621, 373]]],
  },
}
const NIGHT_TALL: Scene = {
  src: deskNightMobile, alt: NIGHT_WIDE.alt,
  w: 848, h: 1264, keepX1: 0, keepX2: 848,
  shapes: {
    laptop: [[[460, 711], [599, 726], [590, 814], [578, 880], [386, 862], [417, 820], [446, 814]]],
    book: [[[302, 926], [330, 879], [399, 867], [467, 876], [542, 901], [552, 920], [511, 979], [436, 964], [355, 951], [302, 936]]],
    stack: [[[760, 870], [848, 880], [848, 1060], [800, 1065], [690, 1020], [685, 960], [720, 915], [730, 890]]],
    chair: [[[50, 790], [150, 782], [262, 800], [280, 850], [296, 1010], [420, 1020], [505, 1065], [518, 1100], [512, 1180], [480, 1264], [60, 1264], [52, 1000]]],
    globe: [[[275, 630], [296, 640], [303, 660], [296, 680], [286, 688], [288, 700], [264, 702], [266, 690], [256, 682], [250, 660], [257, 640]]],
    photos: [rect(122, 195, 183, 305), rect(143, 325, 240, 458), rect(68, 390, 137, 525), rect(150, 475, 228, 540)],
    lamp: [[[352, 538], [392, 538], [424, 620], [378, 623], [377, 755], [402, 762], [402, 781], [346, 781], [346, 762], [369, 755], [368, 623], [320, 620]]],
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
  const [infoOpen, setInfoOpen] = useState(false)
  const [popup, setPopup] = useState<'me' | 'travel' | null>(null)
  const [tripIdx, setTripIdx] = useState(0)
  const [zoomed, setZoomed] = useState<TripPhoto | null>(null)
  const meOpen = popup === 'me'
  const travelOpen = popup === 'travel'
  const setMeOpen = (open: boolean) => setPopup(open ? 'me' : null)

  function act(a: Action) {
    if (a === 'theme') return onToggleTheme()
    if (a === 'me' || a === 'travel') return setPopup(a)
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
  const shapesFor = (h: Hotspot) => sc.shapes[h.id]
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
                  onMouseEnter={() => { setHovered(h.id); if (h.action === 'theme') setWarm(true) }}
                  onMouseLeave={() => setHovered(cur => (cur === h.id ? null : cur))}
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
                }}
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

      {/* the chair opens a little "about me" card */}
      <AnimatePresence>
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
              aria-label="About me"
              initial={{ opacity: 0, y: 20, rotate: -4, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, rotate: -1.5, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              onClick={e => e.stopPropagation()}
            >
              <button type="button" className="desk-me-close" aria-label="Close" onClick={() => setMeOpen(false)}>×</button>
              <div className="desk-me-photo"><img src={mePhoto} alt="Tiffany Ho" /></div>
              <div className="desk-me-body">
                <p className="desk-me-hi">hi, it&rsquo;s me!</p>
                <p className="desk-me-name">Tiffany Ho</p>
                <ul className="desk-me-facts">
                  <li>Systems Design Engineering @ UWaterloo</li>
                  <li>currently building @ Rich Media</li>
                  <li>Markham ↔ Waterloo</li>
                  <li>seeking summer 2027 internships</li>
                </ul>
                <div className="desk-me-actions">
                  <button type="button" onClick={() => act('life')}>see my life →</button>
                  <button type="button" onClick={() => act('passions')}>my passions →</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* the globe opens a "traveling" postcard */}
      <AnimatePresence>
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
                  <div className="desk-travel-photos" key={tripIdx}>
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
      </AnimatePresence>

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
