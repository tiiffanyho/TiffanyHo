import { experiences } from '../../data/experience'
import { projects } from '../../data/projects'
import DrawnLine from '../DrawnLine'
import mePhoto from '../images/life/portrait.avif'

/** The projects at the spot where tech meets wellness, in my own words. */
const WELLNESS = [
  { name: 'Rehably', line: 'a physio exercise-correction tool' },
  { name: 'Coach Studio', line: 'a training app' },
  { name: 'Brim', line: 'a wearable that helps blind users understand what’s around them' },
]

interface Props {
  onNavigate: (id: string) => void
  onOpenProject: (name: string) => void
}

/** The longer "about me": a few paragraphs in my own words, then where I've worked. */
export default function About({ onNavigate, onOpenProject }: Props) {
  return (
    <div className="ab">
      <section aria-label="About me">
        {/* a photo of me on the left, the first paragraph beside it */}
        <div className="ab-intro">
        <figure className="ab-photo"><img src={mePhoto} alt="Photo of Tiffany Ho" /></figure>
        <div className="ab-story">
        <p className="ab-kicker">hi, i&rsquo;m tiffany</p>
        <p className="ab-p">
          I study Systems Design Engineering at <strong className="ab-uw">The University of Waterloo</strong>, and right now I&rsquo;m building financial applications at
          Rich Media in Toronto.
        </p>
        <DrawnLine className="ab-line" />
        </div>
        </div>

        {/* the story, with a little hand-written path from the arts to building in the margin */}
        <div className="ab-more">
          <p className="ab-p ab-p--story">
            I&rsquo;ve always liked <span className="ab-mark">making things</span>. Ever since I was young
            I&rsquo;ve loved the arts, from <em className="ab-art">dancing</em> and <em className="ab-art">painting</em> to{' '}
            <em className="ab-art">designing</em>; it&rsquo;s my happy place. These days I build, and I love solving problems
            into a product that looks good and works.
          </p>
          <ol className="ab-path" aria-label="From the arts to building">
            <li>dancing</li>
            <li>painting</li>
            <li>designing</li>
            <li className="ab-path-now">building</li>
          </ol>
        </div>

        <p className="ab-p ab-p--lately">
          Lately I&rsquo;ve been building at the spot where{' '}
          <span className="ab-underline">
            tech meets sustainability and health
            <svg viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true">
              <path pathLength={1} d="M2 8 C 60 3, 120 10, 180 6 S 260 3, 298 7" />
            </svg>
          </span>.
        </p>
        <p className="ab-note" aria-hidden="true">
          a few of them
          <svg viewBox="0 0 44 40"><path d="M4 6 C 22 2, 34 10, 30 30" /><path d="M22 24 L 30 32 L 37 23" /></svg>
        </p>

        <div className="ab-projects">
          {WELLNESS.map(w => {
            const p = projects.find(x => x.name === w.name)
            if (!p) return null
            return (
              <button type="button" key={w.name} className="pc-card ab-pcard" onClick={() => onOpenProject(w.name)} title={w.line.charAt(0).toUpperCase() + w.line.slice(1)}>
                <div className="pc-media">
                  {p.images?.[0]
                    ? <img src={p.images[0]} alt={p.imageAlts?.[0] ?? `${p.name} preview`} className="pc-img" />
                    : <div className="pc-placeholder">{p.name[0]}</div>}
                </div>
                <div className="ab-pcard-name">{p.name}</div>
              </button>
            )
          })}
        </div>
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
