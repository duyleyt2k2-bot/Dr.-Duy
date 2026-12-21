import Reveal from './Reveal.jsx'
import { profile } from '../data/profile.js'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">{profile.title}</div>
          <h1>{profile.name}<br /><em>Nụ cười khỏe</em> bắt đầu từ sự tận tâm.</h1>
          <p className="role">{profile.role}</p>
          <p className="lead">{profile.lead}</p>
          <div className="btns">
            <a href="#contact" className="btn btn-primary">📅 Đặt lịch tư vấn</a>
            <a href="#journey" className="btn btn-ghost">Xem hồ sơ →</a>
          </div>
        </Reveal>

        <Reveal className="portrait-box">
          <div className="portrait">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.shortName} />
            ) : (
              <div className="placeholder">
                <svg viewBox="0 0 24 24"><path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-9 2.2-9 5v3h18v-3c0-2.8-4.6-5-9-5z" /></svg>
                Ảnh chân dung của bạn
              </div>
            )}
          </div>
          <div className="badge-float">
            <strong>{profile.patientsBadge}</strong>
            <span>bệnh nhân<br />đã tin tưởng</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
