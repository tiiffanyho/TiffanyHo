import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Home from './tabs/Home'
import About from './tabs/About'
import Experience from './tabs/Experience'
import Projects from './tabs/Projects'
import Passions from './tabs/Passions'

const TABS = [
  { id: 'about',      label: 'About Me' },
  { id: 'projects',   label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'home',       label: 'My Desk' },
  { id: 'passions',   label: 'Passions' },
]

/* the panel itself just fades; its blocks drop in from the top like bricks (see dropBricks) */
const panelVariants = {
  enter:  { opacity: 0 },
  center: { opacity: 1 },
  exit:   { opacity: 0 },
}

/** containers whose children each drop in as their own brick */
const BRICK_ROWS = '.tl, .projects-grid, .community-grid, .ab-projects, .ab-exp, .vs-grid, .ps-board'

/** Drop the tab's blocks in from above, one after another, landing with a little bounce. */
function dropBricks(panel: HTMLElement | null) {
  if (!panel || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const bricks: HTMLElement[] = []
  const rows = Array.from(panel.querySelectorAll<HTMLElement>(BRICK_ROWS))
  const collect = (el: Element) => {
    for (const child of Array.from(el.children) as HTMLElement[]) {
      if (child.matches(BRICK_ROWS)) bricks.push(...(Array.from(child.children) as HTMLElement[]))
      else if (rows.some(r => child.contains(r))) collect(child)
      else bricks.push(child)
    }
  }
  collect(panel)
  bricks.forEach((b, i) => {
    b.style.animationDelay = `${Math.min(i, 14) * 60}ms`
    b.classList.add('brick-drop')
    b.addEventListener('animationend', function done(e) {
      if (e.target !== b) return
      b.classList.remove('brick-drop')
      b.style.animationDelay = ''
      b.removeEventListener('animationend', done)
    })
  })
}


interface Props {
  activeTab: string
  direction: number
  onNavigate: (id: string) => void
  dark: boolean
  onToggleTheme: () => void
}

export default function RightPanel({ activeTab, direction, onNavigate, dark, onToggleTheme }: Props) {
  // clicking the tab you're already on resets it (e.g. closes an open project)
  const [resets, setResets] = useState(0)
  // a project to open straight away when About Me links to it
  const [projectToOpen, setProjectToOpen] = useState<string | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  function selectTab(id: string) {
    setProjectToOpen(null)
    if (id === activeTab) {
      setResets(r => r + 1)
      panelRef.current?.scrollTo({ top: 0 })
    } else {
      onNavigate(id)
    }
  }

  return (
    <main className="right-panel">

      {/* TAB STRIP — notebook tabs along the top */}
      <nav className="tab-strip">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => selectTab(tab.id)}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="tab-indicator"
                className="tab-indicator"
                transition={{ type: 'spring', stiffness: 400, damping: 35 }}
              />
            )}
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
        {/* theme toggle */}
        <button
          className="tab tab-theme"
          onClick={onToggleTheme}
          title={dark ? 'Light mode' : 'Night mode'}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </nav>

      {/* TAB CONTENT */}
      <div className="tab-content">
        {/* initial={false}: nothing drops in on first page load, only when switching tabs */}
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={activeTab}
            ref={panelRef}
            className={`tab-panel${activeTab === 'home' ? ' tab-panel--bleed' : ''}`}
            custom={direction}
            variants={panelVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onAnimationStart={def => { if (def === 'center') dropBricks(panelRef.current) }}
          >
            {activeTab === 'home' && <Home key={resets} onNavigate={onNavigate} dark={dark} onToggleTheme={onToggleTheme} />}
            {activeTab === 'about' && <About key={resets} onNavigate={onNavigate} onOpenProject={name => { setProjectToOpen(name); onNavigate('projects') }} />}
            {activeTab === 'experience' && <Experience key={resets} />}
            {activeTab === 'projects' && <Projects key={resets} open={projectToOpen} />}
            {activeTab === 'passions' && <Passions key={resets} />}
          </motion.div>
        </AnimatePresence>
      </div>

    </main>
  )
}
