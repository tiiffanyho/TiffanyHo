import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { experiences } from '../data/experience'
import { projects } from '../data/projects'

interface TerminalLine {
  id: number
  text: string
  kind: 'system' | 'prompt' | 'output' | 'error'
}

interface Props {
  dark: boolean
  onToggleTheme: () => void
  onNavigate: (id: string) => void
  onClose: () => void
}

interface FileNode {
  type: 'file'
  lines: string[]
}

interface DirNode {
  type: 'dir'
  children: Record<string, FileNode | DirNode>
  tabId?: string
  tabLabel?: string
}

function slugify(raw: string): string {
  const base = raw.split('·')[0].trim()
  return base.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}

const ABOUT_LINES = [
  "Hey I'm Tiffany!",
  "I enjoy bringing ideas to life. I'm always looking for new opportunities to learn and grow, and I'm excited to see where my passion for design and development takes me in the future.",
]

const LINKS_LINES = [
  'LinkedIn   linkedin.com/in/tiffany-ho-8158442b7',
  'GitHub     github.com/tiiffanyho',
  'Email      tiffanyho0903@gmail.com',
]

function buildExperienceDir(): DirNode {
  const children: Record<string, FileNode> = {}
  experiences.forEach(e => {
    const desc = Array.isArray(e.description) ? e.description : [e.description]
    children[slugify(e.company)] = {
      type: 'file',
      lines: [e.date, `${e.role} @ ${e.company}`, '', ...desc.map(d => `- ${d}`)],
    }
  })
  return { type: 'dir', children }
}

function buildProjectsDir(): DirNode {
  const children: Record<string, FileNode> = {}
  projects.forEach(p => {
    const lines: string[] = [p.name, '']
    if (p.description) lines.push(p.description, '')
    lines.push(`tags: ${p.tags.join(', ')}`)

    const addField = (label: string, val?: string | string[]) => {
      if (!val) return
      lines.push('', `${label}:`)
      const arr = Array.isArray(val) ? val : [val]
      arr.forEach(v => lines.push(`  ${v}`))
    }
    addField('inspiration', p.inspiration)
    addField('what it does', p.whatItDoes)
    addField('how it was built', p.howBuilt)
    if (p.builtWith?.length) lines.push('', `built with: ${p.builtWith.join(', ')}`)
    if (p.link) lines.push('', `link: ${p.link}`)
    if (p.github) lines.push(`github: ${p.github}`)
    if (p.devpost) lines.push(`devpost: ${p.devpost}`)

    children[slugify(p.name)] = { type: 'file', lines }
  })
  return { type: 'dir', children }
}

const ROOT: DirNode = {
  type: 'dir',
  children: {
    about: { type: 'file', lines: ABOUT_LINES },
    links: { type: 'file', lines: LINKS_LINES },
    experience: { ...buildExperienceDir(), tabId: 'experience', tabLabel: 'Experience' },
    projects: { ...buildProjectsDir(), tabId: 'projects', tabLabel: 'Projects' },
  },
}

const BOOT_LINES = [
  "Welcome to Tiffany's terminal.",
  "Type 'ls' to look around, or 'help' for a list of commands.",
]

const HELP_LINES = [
  'ls                   list files in this directory',
  'cd <name>            enter a directory (also opens that page)',
  'cd ..                go up one directory',
  'cd home              back to the home page',
  'cat <file>           print a file\'s contents',
  'pwd                  print working directory',
  'theme                toggle light / dark mode',
  'clear                clear the screen',
  'exit                 close the terminal',
]

let idCounter = 0
function nextId() {
  idCounter += 1
  return idCounter
}

function makeLines(texts: string[], kind: TerminalLine['kind']): TerminalLine[] {
  return texts.map(text => ({ id: nextId(), text, kind }))
}

function getPrompt(path: string[]): string {
  return `guest@tiffanyho:${path.length ? '~/' + path.join('/') : '~'}$`
}

export default function Terminal({ dark, onToggleTheme, onNavigate, onClose }: Props) {
  const [lines, setLines] = useState<TerminalLine[]>([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [, setHistoryIndex] = useState<number | null>(null)
  const [path, setPath] = useState<string[]>([])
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

  function focusInput() {
    inputRef.current?.focus()
  }

  function currentDir(): DirNode {
    let node: DirNode = ROOT
    for (const seg of path) {
      const child = node.children[seg]
      if (child?.type === 'dir') node = child
    }
    return node
  }

  function runCommand(raw: string): { texts: string[]; kind: 'output' | 'error' } {
    const [cmd, ...rest] = raw.split(/\s+/)
    const arg = rest.join(' ').replace(/\/$/, '')
    const lower = cmd.toLowerCase()

    switch (lower) {
      case 'help':
        return { texts: HELP_LINES, kind: 'output' }

      case 'pwd':
        return { texts: [path.length ? '/' + path.join('/') : '/'], kind: 'output' }

      case 'ls': {
        const entries = Object.entries(currentDir().children)
          .map(([name, node]) => (node.type === 'dir' ? `${name}/` : name))
        return { texts: entries.length ? entries : ['(empty)'], kind: 'output' }
      }

      case 'cd': {
        if (!arg || arg === '~' || arg === '.' || arg === 'home') {
          setPath([])
          onNavigate('home')
          return { texts: [], kind: 'output' }
        }
        if (arg === '..') {
          if (path.length === 0) return { texts: ['cd: already at root'], kind: 'error' }
          setPath(p => p.slice(0, -1))
          return { texts: [], kind: 'output' }
        }
        const key = arg.toLowerCase()
        const target = currentDir().children[key]
        if (!target) return { texts: [`cd: no such file or directory: ${arg}`], kind: 'error' }
        if (target.type !== 'dir') return { texts: [`cd: not a directory: ${arg}`], kind: 'error' }
        setPath(p => [...p, key])
        if (target.tabId) {
          onNavigate(target.tabId)
          return { texts: [`→ opened the ${target.tabLabel} tab`], kind: 'output' }
        }
        return { texts: [], kind: 'output' }
      }

      case 'cat': {
        if (!arg) return { texts: ['usage: cat <file>'], kind: 'error' }
        const key = arg.toLowerCase().replace(/\.txt$/, '')
        const target = currentDir().children[key]
        if (!target) return { texts: [`cat: ${arg}: No such file or directory`], kind: 'error' }
        if (target.type === 'dir') return { texts: [`cat: ${arg}: Is a directory`], kind: 'error' }
        return { texts: target.lines, kind: 'output' }
      }

      case 'theme': {
        const next = dark ? 'light' : 'dark'
        onToggleTheme()
        return { texts: [`switched to ${next} mode`], kind: 'output' }
      }

      case 'exit':
      case 'quit':
        onClose()
        return { texts: ['closing terminal...'], kind: 'output' }

      default: {
        // Forgiving shortcut: typing a bare file/directory name works like `cat`/`cd`.
        if (rest.length === 0) {
          const key = lower.replace(/\/$/, '')
          if (key === 'home') {
            setPath([])
            onNavigate('home')
            return { texts: [], kind: 'output' }
          }
          const target = currentDir().children[key]
          if (target?.type === 'file') return { texts: target.lines, kind: 'output' }
          if (target?.type === 'dir') {
            setPath(p => [...p, key])
            if (target.tabId) {
              onNavigate(target.tabId)
              return { texts: [`→ opened the ${target.tabLabel} tab`], kind: 'output' }
            }
            return { texts: [], kind: 'output' }
          }
        }
        return { texts: [`command not found: ${cmd}. Type 'help' for a list of commands.`], kind: 'error' }
      }
    }
  }

  function handleSubmit() {
    const trimmed = input.trim()
    if (trimmed === '') return

    setHistory(h => [...h, trimmed])
    setHistoryIndex(null)
    setInput('')

    if (trimmed.toLowerCase() === 'clear') {
      setLines([])
      return
    }

    const promptStr = getPrompt(path)
    setLines(prev => [...prev, ...makeLines([`${promptStr} ${trimmed}`], 'prompt')])

    const { texts, kind } = runCommand(trimmed)
    if (texts.length) {
      setLines(prev => [...prev, ...makeLines(texts, kind)])
    }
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
    <div className="terminal-window" onClick={focusInput}>
      <div className="terminal-titlebar">
        <button
          type="button"
          className="terminal-dot terminal-dot--red"
          onClick={onClose}
          aria-label="Close terminal"
        />
        <span className="terminal-dot terminal-dot--yellow" />
        <span className="terminal-dot terminal-dot--green" />
        <span className="terminal-title">guest@tiffanyho: ~</span>
      </div>
      <div className="terminal-body" ref={bodyRef}>
        {lines.map(line => (
          <div key={line.id} className={`terminal-line terminal-line--${line.kind}`}>
            {line.text || ' '}
          </div>
        ))}
        <div className="terminal-input-row">
          <span className="terminal-prompt">{getPrompt(path)}</span>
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
      </div>
    </div>
  )
}
