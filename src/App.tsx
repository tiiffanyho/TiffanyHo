import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import LeftPanel from './components/LeftPanel'
import RightPanel from './components/RightPanel'

const TAB_ORDER = ['about', 'projects', 'experience', 'home', 'passions']

export default function App() {
  // start from the theme index.html already applied (saved choice), so there's no flash or mismatch
  const [dark, setDark] = useState(() => document.documentElement.getAttribute('data-theme') === 'dark')
  const [activeTab, setActiveTab] = useState('about')   // the site opens on About Me
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#14110f' : '#ede5d8')
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* storage blocked: the choice just won't be remembered */ }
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
      <motion.div
        className="site-shell"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <LeftPanel />
        <div className="resize-handle" />
        <RightPanel
          activeTab={activeTab}
          direction={direction}
          onNavigate={navigate}
          dark={dark}
          onToggleTheme={() => setDark(d => !d)}
        />
      </motion.div>
    </>
  )
}
