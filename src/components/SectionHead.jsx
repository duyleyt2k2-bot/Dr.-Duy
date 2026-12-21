import Reveal from './Reveal.jsx'

// Tiêu đề dùng chung cho mọi section — viết 1 lần, dùng nhiều nơi
export default function SectionHead({ eyebrow, title, desc }) {
  return (
    <Reveal className="sec-head">
      <div className="eyebrow">{eyebrow}</div>
      <h2>{title}</h2>
      {desc && <p>{desc}</p>}
    </Reveal>
  )
}
