import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import { education, experience } from '../data/profile.js'

// Một cột mốc thời gian — dùng lại cho cả Học vấn và Kinh nghiệm
function Timeline({ heading, items }) {
  return (
    <Reveal>
      <div className="tl-title">{heading}</div>
      <div className="timeline">
        {items.map((it) => (
          <div className="tl-item" key={it.year + it.title}>
            <div className="yr">{it.year}</div>
            <h4>{it.title}</h4>
            <div className="org">{it.org}</div>
            <p>{it.desc}</p>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

export default function Journey() {
  return (
    <section className="block" id="journey">
      <div className="wrap">
        <SectionHead eyebrow="Hành trình" title="Học vấn & Kinh nghiệm" />
        <div className="tl-grid">
          <Timeline heading="🎓 Học vấn" items={education} />
          <Timeline heading="🏥 Kinh nghiệm làm việc" items={experience} />
        </div>
      </div>
    </section>
  )
}
