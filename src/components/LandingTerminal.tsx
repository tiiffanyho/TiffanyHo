import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

interface TerminalLine {
  id: number
  text: string
  kind: 'system' | 'prompt' | 'output' | 'error'
}

interface Props {
  onEnter: () => void
}

const PROMPT = 'guest@tiffanyho:~$'
const TARGET_DIR = 'portfolio'

const ENTER_ALIASES = new Set([
  'enter',
  'enter portfolio',
  'open portfolio',
  'go portfolio',
  'start',
  'go',
  'portfolio',
  'yes',
])

const BOOT_LINES = [
  'tiffanyho — guest session',
  "New to the terminal? Type 'enter' (or just click below) to go in — or 'help' for everything else.",
]

const HELP_LINES = [
  'ls                   list files in this directory',
  'cd <name>            enter a directory',
  'enter                shortcut: go straight in',
  'whoami               who you are',
  'clear                clear the screen',
]

let idCounter = 0
function nextId() {
  idCounter += 1
  return idCounter
}

function makeLines(texts: string[], kind: TerminalLine['kind']): TerminalLine[] {
  return texts.map(text => ({ id: nextId(), text, kind }))
}

export default function LandingTerminal({ onEnter }: Props) {
  const [lines, setLines] = useState<TerminalLine[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [, setHistoryIndex] = useState<number | null>(null)
  const [locked, setLocked] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setLines(makeLines(BOOT_LINES, 'system'))
  }, [])

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [lines])

  useEffect(() => {
    if (!locked) return
    const timer = setTimeout(onEnter, 650)
    return () => clearTimeout(timer)
  }, [locked, onEnter])

  function focusInput() {
    inputRef.current?.focus()
  }

  function enterSite() {
    if (locked) return
    setLocked(true)
    setLines(prev => [...prev, ...makeLines([`entering ${TARGET_DIR}/ ...`], 'output')])
  }

  function runCommand(raw: string): { texts: string[]; kind: 'output' | 'error' } {
    const [cmd, ...rest] = raw.split(/\s+/)
    const arg = rest.join(' ')
    const lower = cmd.toLowerCase()

    switch (lower) {
      case 'help':
        return { texts: HELP_LINES, kind: 'output' }

      case 'ls':
        return { texts: [`drwxr-xr-x  ${TARGET_DIR}/`], kind: 'output' }

      case 'whoami':
        return { texts: ['guest'], kind: 'output' }

      case 'cd': {
        if (!arg) return { texts: ['cd: missing operand'], kind: 'error' }
        return { texts: [`cd: no such file or directory: ${arg}`], kind: 'error' }
      }

      default:
        return { texts: [`command not found: ${cmd}. Type 'help' for a list of commands.`], kind: 'error' }
    }
  }

  function handleSubmit() {
    if (locked) return
    const trimmed = input.trim()
    if (trimmed === '') return

    setHistory(h => [...h, trimmed])
    setHistoryIndex(null)
    setInput('')

    const normalized = trimmed.toLowerCase().replace(/\s+/g, ' ').replace(/\/$/, '')

    if (normalized === 'clear') {
      setLines([])
      return
    }

    setLines(prev => [...prev, ...makeLines([`${PROMPT} ${trimmed}`], 'prompt')])

    const words = normalized.split(' ')
    const isCdIntoTarget = words[0] === 'cd' && words.slice(1).join(' ') === TARGET_DIR
    if (ENTER_ALIASES.has(normalized) || isCdIntoTarget) {
      enterSite()
      return
    }

    const { texts, kind } = runCommand(trimmed)
    setLines(prev => [...prev, ...makeLines(texts, kind)])
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      handleSubmit()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (history.length === 0) return
      setHistoryIndex(prev => {
        const next = prev === null ? history.length - 1 : Math.max(0, prev - 1)
        setInput(history[next])
        return next
      })
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHistoryIndex(prev => {
        if (prev === null) return null
        const next = prev + 1
        if (next >= history.length) {
          setInput('')
          return null
        }
        setInput(history[next])
        return next
      })
    }
  }

  return (
    <div className="landing-terminal-overlay">
      <div className="terminal-window landing-terminal-window" onClick={focusInput}>
        <div className="terminal-titlebar">
          <span className="terminal-dot terminal-dot--red" />
          <span className="terminal-dot terminal-dot--yellow" />
          <span className="terminal-dot terminal-dot--green" />
          <span className="terminal-title">guest@tiffanyho: ~</span>
        </div>
        <div className="terminal-body landing-terminal-body" ref={bodyRef}>
          {lines.map(line => (
            <div key={line.id} className={`terminal-line terminal-line--${line.kind}`}>
              {line.text || ' '}
            </div>
          ))}
          {!locked && (
            <div className="terminal-input-row">
              <span className="terminal-prompt">{PROMPT}</span>
              <input
                ref={inputRef}
                className="terminal-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal command input"
              />
            </div>
          )}
        </div>
        <div className="terminal-footer">
          <span className="terminal-footer-hint">
            first time here? type <code>enter</code> or <code>help</code>
          </span>
          <button
            type="button"
            className="terminal-enter-btn"
            onClick={enterSite}
            disabled={locked}
          >
            enter site →
          </button>
        </div>
      </div>
    </div>
  )
}
