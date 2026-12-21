import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import { certificates } from '../data/profile.js'

export default function Certificates() {
  return (
    <section className="block certs" id="certs">
      <div className="wrap">
        <SectionHead eyebrow="Chứng nhận" title="Chứng chỉ & Đào tạo quốc tế" />
        <div className="cert-grid">
          {certificates.map((c) => (
            <Reveal className="cert" key={c.title}>
              <div className="yr">{c.year}</div>
              <h4>{c.title}</h4>
              <span>{c.issuer}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
