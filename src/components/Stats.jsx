import { useEffect, useState } from 'react'
import { useInView } from '../hooks/useInView.js'
import { stats } from '../data/profile.js'

// Một con số tự đếm từ 0 lên khi cuộn tới
function Counter({ value }) {
  const [ref, inView] = useInView(0.5)
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    const t0 = performance.now(), dur = 1600
    let raf
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])

  return <strong ref={ref}>{n.toLocaleString('vi-VN')}{n === value && '+'}</strong>
}

export default function Stats() {
  return (
    <div className="stats">
      <div className="wrap">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <Counter value={s.value} />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
