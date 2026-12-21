import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import { services } from '../data/profile.js'

export default function Services() {
  return (
    <section className="block services" id="services">
      <div className="wrap">
        <SectionHead
          eyebrow="Lĩnh vực chuyên môn"
          title="Tôi có thể giúp gì cho bạn?"
          desc="Các dịch vụ điều trị tôi trực tiếp thực hiện, từ chăm sóc cơ bản đến can thiệp chuyên sâu."
        />
        <div className="svc-grid">
          {services.map((s) => (
            <Reveal className="svc" key={s.title}>
              <div className="ic">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
