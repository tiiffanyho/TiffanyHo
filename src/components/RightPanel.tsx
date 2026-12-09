import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Home from './tabs/Home'
import About from './tabs/About'
import Experience from './tabs/Experience'
import Projects from './tabs/Projects'
import Passions from './tabs/Passions'

const TABS = [
  { id: 'home',       label: 'My Desk' },
  { id: 'about',      label: 'About Me' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects',   label: 'Projects' },
  { id: 'passions',   label: 'Passions' },
]

const pageFlipVariants = {
  enter:  (dir: number) => ({ rotateY: dir > 0 ? 70 : -70, opacity: 0, scale: 0.94 }),
  center: { rotateY: 0, opacity: 1, scale: 1 },
  exit:   (dir: number) => ({ rotateY: dir > 0 ? -70 : 70, opacity: 0, scale: 0.94 }),
}


interface Props {
  activeTab: string
  direction: number
  onNavigate: (id: string) => void
  intro: boolean
  onBackToIntro: () => void
  dark: boolean
  onToggleTheme: () => void
}

export default function RightPanel({ activeTab, direction, onNavigate, intro, onBackToIntro, dark, onToggleTheme }: Props) {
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

      {/* TAB STRIP — along the top (a column down the left on the opening screen) */}
      <nav className="tab-strip">
        {/* back to the opening view, for anyone who'd rather not have the side cards */}
        {!intro && (
          <button type="button" className="tab tab-menu" onClick={onBackToIntro} title="Back to the full view" aria-label="Back to the full view">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        )}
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
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeTab}
            ref={panelRef}
            className={`tab-panel${activeTab === 'home' ? ' tab-panel--bleed' : ''}`}
            custom={direction}
            variants={pageFlipVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
            style={{ transformOrigin: 'center center', backfaceVisibility: 'hidden' }}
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
