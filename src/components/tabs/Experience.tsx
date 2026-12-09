import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { experiences } from '../../data/experience'
import { community } from '../../data/community'
import ResumeScribble from '../ResumeScribble'
import resumePdf from '../images/resume/TiffanyHoResume.pdf?url'

const CONNECTORS = ['then...', 'and then...', 'earlier still...']

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(null)   // every chapter starts closed
  const headRef = useRef<HTMLDivElement>(null)
  const resumeRef = useRef<HTMLAnchorElement>(null)

  function toggle(i: number) {
    setExpanded(prev => prev === i ? null : i)
  }

  return (
    <>
      <div className="section-head-row section-head-row--scribble" ref={headRef}>
        <h2 className="section-head">Experience</h2>
        <ResumeScribble rowRef={headRef} targetRef={resumeRef} />
        <a ref={resumeRef} className="resume-btn resume-btn--green" href={resumePdf} download="Tiffany Ho - Resume.pdf">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="M7 10l5 5 5-5" />
            <path d="M12 15V3" />
          </svg>
          Download Resume
        </a>
      </div>
      <div className="storyboard">
        {experiences.map((item, i) => (
          <div key={i} className="sb-entry">
            <div
              className={`sb-panel${expanded === i ? ' sb-panel--open' : ''}`}
              onClick={() => toggle(i)}
              role="button"
              tabIndex={0}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(i) } }}
            >
              <div className="sb-accent" />

              {/* Chapter header */}
              <div className="sb-header">
                <div className="sb-chapter-label">
                  <span className="sb-chapter-word">chapter</span>
                  <span className="sb-chapter-num">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="sb-date">{item.date}</div>
              </div>

              {/* Body */}
              <div className="sb-body">
                {item.logo && (
                  <img
                    className="sb-logo"
                    src={item.logo}
                    alt={item.company}
                    style={item.logoSize ? { width: item.logoSize } : undefined}
                  />
                )}
                <div className="sb-info">
                  <div className="sb-role">{item.role}</div>
                  <div className="sb-company">{item.company}</div>
                </div>
                <motion.span
                  className="sb-toggle-arrow"
                  animate={{ rotate: expanded === i ? 180 : 0 }}
                  transition={{ duration: 0.25 }}
                  style={{ display: 'inline-block' }}
                >
                  ↓
                </motion.span>
              </div>

              {/* Expandable bullets */}
              <AnimatePresence initial={false}>
                {expanded === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <ul className="sb-bullets">
                      {(Array.isArray(item.description) ? item.description : [item.description]).map(
                        (pt, j) => (
                          <li key={j}>
                            <span className="sb-bullet-dash">—</span>
                            <span>{pt}</span>
                          </li>
                        )
                      )}
                    </ul>
                    {item.links && item.links.length > 0 && (
                      <div className="sb-links">
                        {item.links.map(link => (
                          <a
                            key={link.url}
                            className="sb-link"
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={e => e.stopPropagation()}
                            onKeyDown={e => e.stopPropagation()}
                          >
                            {link.url.includes('github.com') ? (
                              <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true">
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/>
                              </svg>
                            ) : (
                              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M2 12h20" />
                                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                              </svg>
                            )}
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Narrative connector between panels */}
            {i < experiences.length - 1 && (
              <div className="sb-connector">
                <div className="sb-connector-line" />
                <span className="sb-connector-text">{CONNECTORS[i]}</span>
                <div className="sb-connector-line" />
              </div>
            )}
          </div>
        ))}
      </div>

      <h3 className="community-head">Community Involvement</h3>
      <div className="community-grid">
        {community.map((item, i) => (
          <div className="community-card" key={i}>
            {item.logo ? (
              <img className="community-logo" src={item.logo} alt={item.org} />
            ) : (
              <div className="community-monogram">{item.org[0]}</div>
            )}
            <div className="community-info">
              <div className="community-role">{item.role}</div>
              <div className="community-org">{item.org}</div>
              <div className="community-meta">{item.location} · {item.date}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
