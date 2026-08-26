import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Terminal from './Terminal'

interface Props {
  dark: boolean
  onToggleTheme: () => void
  onNavigate: (id: string) => void
  onClose: () => void
}

export default function TerminalModal({ dark, onToggleTheme, onNavigate, onClose }: Props) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <motion.div
      className="terminal-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
    >
      <motion.div
        className="terminal-modal-window"
        initial={{ opacity: 0, scale: 0.96, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        onClick={e => e.stopPropagation()}
      >
        <Terminal dark={dark} onToggleTheme={onToggleTheme} onNavigate={onNavigate} onClose={onClose} />
      </motion.div>
    </motion.div>
  )
}
