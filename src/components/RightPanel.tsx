import { AnimatePresence, motion } from 'framer-motion'
import Home from './tabs/Home'
import Experience from './tabs/Experience'
import Projects from './tabs/Projects'

const TABS = [
  { id: 'home',       label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects',   label: 'Projects' },
]

const pageFlipVariants = {
  enter:  (dir: number) => ({ rotateY: dir > 0 ? 70 : -70, opacity: 0, scale: 0.94 }),
  center: { rotateY: 0, opacity: 1, scale: 1 },
  exit:   (dir: number) => ({ rotateY: dir > 0 ? -70 : 70, opacity: 0, scale: 0.94 }),
}

const COMPONENTS: Record<string, React.ReactNode> = {
  home:       <Home />,
  experience: <Experience />,
  projects:   <Projects />,
}

interface Props {
  activeTab: string
  direction: number
  onNavigate: (id: string) => void
  onOpenTerminal: () => void
}

export default function RightPanel({ activeTab, direction, onNavigate, onOpenTerminal }: Props) {
  return (
    <main className="right-panel">

      {/* TAB STRIP — left-side notebook tabs */}
      <nav className="tab-strip">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onNavigate(tab.id)}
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
        <button
          className="tab tab-terminal"
          onClick={onOpenTerminal}
          aria-label="Open terminal"
        >
          <span className="tab-label">Terminal</span>
        </button>
      </nav>

      {/* TAB CONTENT */}
      <div className="tab-content">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeTab}
            className="tab-panel"
            custom={direction}
            variants={pageFlipVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
            style={{ transformOrigin: 'center center', backfaceVisibility: 'hidden' }}
          >
            {COMPONENTS[activeTab]}
          </motion.div>
        </AnimatePresence>
      </div>

    </main>
  )
}
