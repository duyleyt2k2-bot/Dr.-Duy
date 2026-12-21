import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import { about } from '../data/profile.js'

export default function About() {
  return (
    <section className="block" id="about">
      <div className="wrap">
        <SectionHead eyebrow="Giới thiệu" title="Về tôi" />
        <div className="about-grid">
          <Reveal>
            {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            <ul className="info-list">
              {about.info.map((it) => (
                <li key={it.label}><b>{it.label}</b>{it.value}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <div className="quote">
              “{about.quote}”
              <small>— Phương châm làm nghề</small>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
