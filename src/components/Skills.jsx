import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import { useInView } from '../hooks/useInView.js'
import { skills, tools } from '../data/profile.js'

export default function Skills() {
  const [ref, inView] = useInView()
  return (
    <section className="block" id="skills">
      <div className="wrap">
        <SectionHead eyebrow="Kỹ năng" title="Thế mạnh chuyên môn" />
        <div className="skills-wrap">
          <div ref={ref} className={`reveal ${inView ? 'in' : ''}`}>
            {skills.map((s) => (
              <div className="bar" key={s.name}>
                <div className="bar-top"><span>{s.name}</span><span>{s.level}%</span></div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: inView ? `${s.level}%` : 0 }} />
                </div>
              </div>
            ))}
          </div>
          <Reveal>
            <p style={{ color: 'var(--ink-soft)', marginBottom: 20 }}>Công nghệ & kỹ năng mềm tôi sử dụng hằng ngày:</p>
            <div className="tags">
              {tools.map((t) => <span key={t}>{t}</span>)}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
