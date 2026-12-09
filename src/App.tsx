import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import LeftPanel from './components/LeftPanel'
import RightPanel from './components/RightPanel'

const TAB_ORDER = ['home', 'about', 'experience', 'projects', 'passions']

export default function App() {
  // start from the theme index.html already applied (saved choice), so there's no flash or mismatch
  const [dark, setDark] = useState(() => document.documentElement.getAttribute('data-theme') === 'dark')
  // the site opens on About Me, full screen; the first move to another tab brings in the usual layout
  const [activeTab, setActiveTab] = useState('about')
  const [intro, setIntro] = useState(true)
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
    if (intro) {
      setIntro(false)
      // on phones the left column reappears above the tabs, so bring the chosen tab back into view
      if (window.matchMedia('(max-width: 760px)').matches) {
        requestAnimationFrame(() => document.querySelector('.right-panel')?.scrollIntoView({ behavior: 'smooth' }))
      }
    }
  }

  return (
    <>
      <motion.div
        className={`site-shell${intro ? ' is-intro' : ' after-intro'}`}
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
          intro={intro}
          onBackToIntro={() => {
            // back to the opening view: About Me on its own, full screen
            setDirection(TAB_ORDER.indexOf('about') > TAB_ORDER.indexOf(activeTab) ? 1 : -1)
            setActiveTab('about')
            setIntro(true)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          dark={dark}
          onToggleTheme={() => setDark(d => !d)}
        />
      </motion.div>
    </>
  )
}
