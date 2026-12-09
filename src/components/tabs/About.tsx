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
      <section>
        <h2 className="ab-heading">about me</h2>

        <p className="ab-p">
          My name&rsquo;s Tiffany, and I&rsquo;m a student at <strong className="ab-uw">Waterloo</strong> studying{' '}
          <Note tip="part engineering, part design: figuring out how people, tools and systems fit together">
            Systems Design Engineering
          </Note>
          . Right now I&rsquo;m building client-facing tools at Rich Media in Toronto.
        </p>

        <p className="ab-p">
          I love to <span className="ab-hl ab-hl--green">create</span>. Whether it&rsquo;s testing a recipe until
          it&rsquo;s just right, painting in{' '}
          <Note tip="the name at the top of this page is one of my gouache paintings">gouache</Note>, or turning a
          messy problem into something that looks good and actually works, making things is a big part of who I am.
        </p>

        <p className="ab-p">
          When I&rsquo;m not building, I&rsquo;m usually outside or holding a coffee: hiking, snowboarding, or{' '}
          <Note tip="currently reading Outliers by Malcolm Gladwell">reading</Note> somewhere cozy. These days
          I&rsquo;m exploring where technology meets <span className="ab-hl ab-hl--accent">design + wellness</span>.
        </p>
      </section>

      <section>
        <h2 className="ab-heading">experience</h2>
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
