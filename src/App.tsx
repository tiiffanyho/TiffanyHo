import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import LeftPanel from './components/LeftPanel'
import RightPanel from './components/RightPanel'
import LandingTerminal from './components/LandingTerminal'
import TerminalModal from './components/TerminalModal'

const TAB_ORDER = ['home', 'experience', 'projects']

export default function App() {
  const [dark, setDark] = useState(false)
  const [entered, setEntered] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('home')
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  function navigate(id: string) {
    if (id === activeTab) return
    const oldIdx = TAB_ORDER.indexOf(activeTab)
    const newIdx = TAB_ORDER.indexOf(id)
    setDirection(newIdx > oldIdx ? 1 : -1)
    setActiveTab(id)
  }

  return (
    <>
      {!entered ? (
        <div style={{ height: '100%' }}>
          <LandingTerminal onEnter={() => setEntered(true)} />
        </div>
      ) : (
        <motion.div
          className="site-shell"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <LeftPanel dark={dark} onToggle={() => setDark(d => !d)} />
          <div className="resize-handle" />
          <RightPanel
            activeTab={activeTab}
            direction={direction}
            onNavigate={navigate}
            onOpenTerminal={() => setTerminalOpen(true)}
          />
        </motion.div>
      )}

      {terminalOpen && (
        <TerminalModal
          dark={dark}
          onToggleTheme={() => setDark(d => !d)}
          onNavigate={navigate}
          onClose={() => setTerminalOpen(false)}
        />
      )}
    </>
  )
}
