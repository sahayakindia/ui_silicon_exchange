import { useEffect, useState } from 'react'
import h1 from '../../assets/hero-1.jpg'
import h2 from '../../assets/hero-2.jpg'
import h3 from '../../assets/hero-3.jpg'
import h4 from '../../assets/hero-4.jpg'
import h5 from '../../assets/hero-5.jpg'
import Ico from '../Ico.jsx'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js'

// One project per hero photo. ALL scores are simulated demo values (DEMO-001 and DEMO-002
// match the live demo project pages; the rest are illustrative).
const slides = [
  {
    src: h1, tag: 'Campus & land', mw: 60, place: 'Hyderabad, India',
    code: 'DEMO-001', name: 'Hyderabad AI Factory', href: '/projects-1/hyd-60?section=overview',
    score: 65, risk: 'Moderate', confidence: 67, gpu: 'GB200 NVL72', target: 'Q3 2028',
    factors: { 'Power & grid': 67, 'Land & site': 82, Permits: 62, Offtake: 50 },
  },
  {
    src: h2, tag: 'Data hall', mw: 40, place: 'Abu Dhabi, UAE',
    code: 'DEMO-002', name: 'AI Campus · Abu Dhabi', href: '/projects-1/auh-40?section=overview',
    score: 63, risk: 'Moderate', confidence: 58, gpu: 'HGX B200', target: 'Q4 2027',
    factors: { 'Power & grid': 77, 'Land & site': 52, Permits: 44, Offtake: 72 },
  },
  {
    src: h3, tag: 'Site overview', mw: 48, place: 'Chennai, India',
    code: 'DEMO-003', name: 'Chennai Edge Campus', href: '/projects-1/maa-48?section=overview',
    score: 71, risk: 'Low', confidence: 74, gpu: 'H200 SXM', target: 'Q2 2028',
    factors: { 'Power & grid': 74, 'Land & site': 88, Permits: 66, Offtake: 58 },
  },
  {
    src: h4, tag: 'Facility design', mw: 80, place: 'Singapore',
    code: 'DEMO-004', name: 'Singapore Compute Hub', href: '/projects-1/sin-80?section=overview',
    score: 54, risk: 'Elevated', confidence: 49, gpu: 'GB300 NVL72', target: 'Q1 2029',
    factors: { 'Power & grid': 41, 'Land & site': 63, Permits: 48, Offtake: 69 },
  },
  {
    src: h5, tag: 'Construction', mw: 100, place: 'Mumbai, India',
    code: 'DEMO-005', name: 'Mumbai AI Factory', href: '/projects-1/bom-100?section=overview',
    score: 59, risk: 'Moderate', confidence: 61, gpu: 'HGX B200', target: 'Q4 2028',
    factors: { 'Power & grid': 58, 'Land & site': 79, Permits: 51, Offtake: 46 },
  },
]
const words = ['sponsors', 'capacity buyers', 'investors', 'operators']
const RING = 2 * Math.PI * 20
const riskClass = { Low: 'is-low', Moderate: 'is-mod', Elevated: 'is-high' }
const barColor = (v) => (v >= 75 ? 'var(--ok)' : v >= 60 ? 'var(--warn)' : 'var(--bad)')

export default function Hero() {
  const reduced = usePrefersReducedMotion()
  const [i, setI] = useState(0)
  const [w, setW] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false) // bars/ring start empty, then fill
  useEffect(() => { const t = setTimeout(() => setReady(true), 500); return () => clearTimeout(t) }, [])
  useEffect(() => {
    if (reduced || paused) return
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [reduced, paused])
  useEffect(() => {
    if (reduced) return
    const t = setInterval(() => setW((v) => (v + 1) % words.length), 2400)
    return () => clearInterval(t)
  }, [reduced])
  const s = slides[i]
  const show = ready || reduced

  return (
    <section className="rd-hero" aria-labelledby="rd-hero-title">
      <svg className="rd-hero-circuit" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" strokeWidth="1.2" strokeLinejoin="round">
          {['M0 120h180l30 30h160', 'M0 470h120l40-40h220', 'M260 600v-90l30-30h120', 'M1200 80h-160l-30 30h-140', 'M1200 520h-200l-40-40h-120', 'M940 0v70l30 30h90'].map((d, k) => (
            <g key={d}><path d={d} className="rd-trace" /><path d={d} className="rd-trace-pulse" style={{ animationDelay: `${k * 0.9}s` }} /></g>
          ))}
        </g>
      </svg>

      <div className="rd-wrap rd-hero-grid">
        <div className="rd-hero-copy">
          <a href="/projects-1" className="rd-pill" data-reveal>
            <span className="rd-pill-dot" /> AI infrastructure exchange <span className="rd-pill-sep" /> 15 demo projects <Ico name="ArrowRight" size={14} />
          </a>
          <h1 id="rd-hero-title" data-reveal>
            From AI ambition to <span className="rd-grad">real AI infrastructure.</span>
          </h1>
          <p className="rd-hero-lede" data-reveal>
            Project records and supporting evidence for{' '}
            <span className="rd-rotator" aria-live="polite"><span key={w}>{words[w]}</span></span>
            . See what is documented, what is still missing, and what to ask next.
          </p>
          <div className="rd-hero-ctas" data-reveal>
            <a href="/projects-1" className="rd-btn rd-btn-primary rd-btn-lg">Explore projects <Ico name="ArrowRight" size={16} /></a>
            <a href="#how" className="rd-btn rd-btn-ghost rd-btn-lg">How it works</a>
          </div>
          <ul className="rd-hero-trust" data-reveal>
            <li><Ico name="ShieldCheck" size={16} /> Evidence-first records</li>
            <li><Ico name="Globe" size={16} /> 10 countries</li>
            <li><Ico name="Zap" size={16} /> 898 MW in concept targets</li>
          </ul>
        </div>

        <div className="rd-hero-visual" data-reveal onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="rd-hero-frame">
            {slides.map((sl, k) => (
              <img key={sl.tag} src={sl.src} alt="" className={k === i ? 'is-on' : ''} loading={k ? 'lazy' : 'eager'} />
            ))}
            <span className="rd-hero-tag">{s.tag}</span>
            <span className="rd-hero-note">Illustrative imagery · not site verification</span>
          </div>

          {/* Project card — follows the photo; use the dots below to switch project */}
          <div className="rd-float rd-float-evidence rd-fp" onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            <div className="rd-float-head">
              <Ico name="Building2" size={15} />
              <a className="rd-fp-title" href={s.href} title="Open project">
                <small>{s.code}</small><span key={s.code} className="rd-fp-swap">{s.name}</span>
              </a>
            </div>

            <div className="rd-fp-top">
              <span className="rd-fp-ring">
                <svg viewBox="0 0 48 48" className="rd-fp-svg" aria-hidden="true">
                  <circle cx="24" cy="24" r="20" className="rd-ring-track" />
                  <circle cx="24" cy="24" r="20" className="rd-fp-bar" strokeDasharray={RING}
                    style={{ strokeDashoffset: show ? RING * (1 - s.score / 100) : RING }} />
                </svg>
                <b key={s.score} className="rd-fp-swap">{s.score}</b>
              </span>
              <span className="rd-fp-meta">
                <small>AIDCX score /100 · <em>Demo</em></small>
                <span className={`rd-fp-risk ${riskClass[s.risk]}`}>Risk · {s.risk}</span>
              </span>
            </div>

            <ul className="rd-fp-factors">
              {Object.entries(s.factors).map(([k, v], n) => (
                <li key={k} style={{ '--d': `${n * 0.15 + 0.6}s` }}>
                  <span>{k}</span>
                  <i><b style={{ width: show ? `${v}%` : 0, background: barColor(v) }} /></i>
                  <em key={v} className="rd-fp-swap">{v}</em>
                </li>
              ))}
            </ul>

            <div className="rd-fp-foot">
              <span><Ico name="FileCheck2" size={13} /> {s.confidence}% evidence</span>
              <span><Ico name="Cpu" size={13} /> {s.gpu}</span>
              <span><Ico name="Clock" size={13} /> {s.target}</span>
              <a href={s.href} className="rd-fp-open">Open <Ico name="ArrowUpRight" size={13} /></a>
            </div>
          </div>

          <div className="rd-float rd-float-mw" aria-hidden="true" key={i}>
            <span className="rd-float-ico"><Ico name="Zap" size={16} /></span>
            <span><strong>{s.mw} MW</strong><small>{s.place}</small></span>
          </div>

          <div className="rd-hero-dots" role="tablist" aria-label="Choose project">
            {slides.map((sl, k) => (
              <button key={sl.tag} type="button" role="tab" aria-selected={k === i} aria-label={`${sl.code} ${sl.name}`} title={sl.name}
                className={k === i ? 'is-on' : ''} onClick={() => setI(k)}>
                <span style={{ animationPlayState: paused ? 'paused' : 'running' }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}