import StatusBar from './StatusBar'
import Typewriter from './Typewriter'
import ExperienceMarquee from './ExperienceMarquee'
import LeftCollage from './LeftCollage'
import namePainted from './images/home/name-painted.webp'
import resumePdf from './images/resume/TiffanyHoResume.pdf?url'

export default function LeftPanel() {
  return (
    <div className="left-col">

      {/* top card — name + philosophy */}
      <div className="card card-top">
        <h1 className="name">
          <img className="name-img" src={namePainted} alt="Tiffany Ho" />
        </h1>
        <StatusBar />
        <Typewriter />
        <a className="left-resume-btn" href={resumePdf} target="_blank" rel="noreferrer">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M9 13h6M9 17h6" />
          </svg>
          View Resume
        </a>
        {/* a handwritten "i love..." right above the sticker collage */}
        <p className="philosophy-label lc-label">i love...</p>
        <LeftCollage />
        <ExperienceMarquee />
      </div>

      {/* bottom card — tagline + contact */}
      <div className="card card-bottom">
        <div className="tagline-row">
          <div className="tagline-text">
            <p className="tagline-heading">
              <span className="tagline-blue">Big ideas</span> start with a simple hello.
            </p>
            <p className="tagline-sub">Let's build something together.</p>
          </div>
          <a className="contact-btn" href="mailto:tiffanyho0903@gmail.com">Let’s Talk</a>
        </div>
      </div>


    </div>
  )
}
