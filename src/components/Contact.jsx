import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import { contact } from '../data/profile.js'

export default function Contact() {
  const tel = 'tel:' + contact.phone.replace(/\s/g, '')
  return (
    <section className="block contact" id="contact">
      <div className="wrap">
        <SectionHead
          eyebrow="Liên hệ"
          title="Hẹn gặp bạn tại phòng khám"
          desc="Hãy liên hệ để được tư vấn miễn phí và đặt lịch khám phù hợp với thời gian của bạn."
        />
        <div className="contact-grid">
          <Reveal>
            <div className="c-item"><div className="ic">📞</div><div><b>Điện thoại / Zalo</b><a href={tel}>{contact.phone}</a></div></div>
            <div className="c-item"><div className="ic">✉️</div><div><b>Email</b><a href={`mailto:${contact.email}`}>{contact.email}</a></div></div>
            <div className="c-item"><div className="ic">📍</div><div><b>Địa chỉ phòng khám</b><span>{contact.address}</span></div></div>
            <div className="c-item">
              <div className="ic">🌐</div>
              <div>
                <b>Mạng xã hội</b>
                {contact.socials.map((s, i) => (
                  <span key={s.name}>{i > 0 && ' · '}<a href={s.url} target="_blank" rel="noreferrer">{s.name}</a></span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal className="hours">
            <h3>Giờ làm việc</h3>
            <table>
              <tbody>
                {contact.hours.map((h) => (
                  <tr key={h.day}><td>{h.day}</td><td>{h.time}</td></tr>
                ))}
              </tbody>
            </table>
            <a href={tel} className="btn">📞 Gọi đặt lịch ngay</a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
