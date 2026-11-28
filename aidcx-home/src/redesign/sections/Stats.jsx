import { useEffect, useRef } from 'react'
import Ico from '../Ico.jsx'
import { audiences, summary } from '../content.js'

const items = [
  { icon: 'Building2', value: summary.count, label: 'Project records' },
  { icon: 'Zap', value: summary.targetMW, suffix: ' MW', label: 'Concept capacity target' },
  { icon: 'Globe', value: summary.countries, label: 'Countries' },
  { icon: 'MapPin', value: summary.locations, label: 'Locations' },
]
const R = 22, C = 2 * Math.PI * R

// Numbers count up while each ring closes; both use one eased progress value (no re-renders).
export function Stats() {
  const root = useRef(null)
  useEffect(() => {
    const el = root.current
    const nums = el.querySelectorAll('[data-num]'), rings = el.querySelectorAll('[data-ring]')
    const paint = (p) => items.forEach((m, k) => {
      nums[k].textContent = (p >= 1 ? m.value : Math.round(m.value * p)).toLocaleString() + (m.suffix || '')
      rings[k].style.strokeDashoffset = String(C * (1 - p))
    })
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return paint(1)
    paint(0)
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => { const p = Math.min((t - t0) / 2200, 1); paint(1 - Math.pow(1 - p, 3)); if (p < 1) raf = requestAnimationFrame(tick) }
      raf = requestAnimationFrame(tick)
    }, { threshold: 0.3 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [])
  return (
    <section className="rd-wrap rd-stats" ref={root} aria-label="Exchange totals">
      {items.map((m) => (
        <div className="rd-stat" key={m.label} data-reveal>
          <span className="rd-stat-ring">
            <svg viewBox="0 0 52 52" className="rd-stat-svg"><circle cx="26" cy="26" r={R} className="rd-ring-track" /><circle cx="26" cy="26" r={R} className="rd-ring-bar" data-ring strokeDasharray={C} strokeDashoffset={C} /></svg>
            <Ico name={m.icon} size={18} />
          </span>
          <span><strong data-num>0</strong><small>{m.label}</small></span>
        </div>
      ))}
      <p className="rd-stats-note">Demo data across all regions. Capacity figures are concept targets, not operating supply.</p>
    </section>
  )
}

export function Marquee() {
  const row = [...audiences, ...audiences]
  return (
    <section className="rd-marquee" aria-label="Who AIDCX is for">
      <p>Built for the whole AI infrastructure value chain</p>
      <div className="rd-marquee-mask">
        <ul className="rd-marquee-track">
          {row.map((a, k) => (
            <li key={k} aria-hidden={k >= audiences.length}><Ico name={a.icon} size={17} />{a.title}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
