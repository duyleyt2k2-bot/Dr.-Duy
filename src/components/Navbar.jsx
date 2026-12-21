import { useState } from 'react'
import { profile } from '../data/profile.js'

const links = [
  { href: '#about', label: 'Giới thiệu' },
  { href: '#services', label: 'Chuyên môn' },
  { href: '#journey', label: 'Học vấn & Kinh nghiệm' },
  { href: '#certs', label: 'Chứng chỉ' },
  { href: '#contact', label: 'Liên hệ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false) // trạng thái menu mobile: mở / đóng

  return (
    <header className="nav">
      <div className="wrap">
        <a href="#top" className="brand">
          <span className="brand-mark">
            <svg viewBox="0 0 24 24"><path d="M12 2C9.5 2 8 3 6.5 3S3 2.5 3 6c0 3 1 5 1.6 8 .5 2.6.9 8 2.9 8 1.7 0 1.8-3.5 2.4-5.6.3-1.1.9-1.6 2.1-1.6s1.8.5 2.1 1.6c.6 2.1.7 5.6 2.4 5.6 2 0 2.4-5.4 2.9-8C20 11 21 9 21 6c0-3.5-2-3-3.5-3S14.5 2 12 2z" /></svg>
          </span>
          {profile.shortName}
        </a>
        <button className="menu-btn" aria-label="Mở menu" onClick={() => setOpen(!open)}>☰</button>
        <ul className={open ? 'open' : ''}>
          {links.map((l) => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
          ))}
        </ul>
        <a href="#contact" className="cta-sm">Đặt lịch khám</a>
      </div>
    </header>
  )
}
