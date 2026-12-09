import type { ReactNode } from 'react'
import { experiences } from '../../data/experience'

/** A phrase with a dashed underline that shows a little note on hover (or keyboard focus). */
function Note({ tip, children }: { tip: string; children: ReactNode }) {
  return (
    <span className="ab-note" tabIndex={0} data-tip={tip}>
      {children}
    </span>
  )
}

interface Props {
  onNavigate: (id: string) => void
}

/** The longer "about me": a few paragraphs in my own words, then where I've worked. */
export default function About({ onNavigate }: Props) {
  return (
    <div className="ab">
      <section aria-label="About me">
        <p className="ab-p">
          My name&rsquo;s Tiffany. I study{' '}
          <Note tip="part engineering, part design: figuring out how people, tools and systems fit together">
            Systems Design Engineering
          </Note>{' '}
          at <strong className="ab-uw">Waterloo</strong>, and right now I&rsquo;m building client-facing tools at
          Rich Media in Toronto.
        </p>

        <p className="ab-p">
          I&rsquo;ve always liked <span className="ab-hl ab-hl--green">making things</span>. I&rsquo;ll test a recipe
          five times until it&rsquo;s right, paint in{' '}
          <Note tip="the name at the top of this page is one of my gouache paintings">gouache</Note> when I need to
          slow down, and get way too into turning a messy problem into something that looks good and actually works.
        </p>

        <p className="ab-p">
          When I&rsquo;m not building, I&rsquo;m usually outside or holding a coffee. I grew up doing dance and
          gymnastics, and now it&rsquo;s hiking and snowboarding. Lately I&rsquo;ve been building at the spot where{' '}
          <span className="ab-hl ab-hl--accent">tech meets wellness</span>: a physio exercise-correction tool, a
          training app for my brother (he&rsquo;s a personal trainer), and a wearable that helps blind users
          understand what&rsquo;s around them.
        </p>
      </section>

      <section aria-label="Experience">
        <ul className="ab-exp">
          {experiences.map(e => {
            const [company] = e.company.split(' · ')
            return (
              <li key={`${e.company}-${e.role}`}>
                <button type="button" className="ab-exp-row" onClick={() => onNavigate('experience')}>
                  <span className="ab-exp-logo">
                    {e.logo ? <img src={e.logo} alt="" /> : <span aria-hidden="true">{company[0]}</span>}
                  </span>
                  <span className="ab-exp-company">{company}</span>
                  <span className="ab-exp-role">{e.role}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
