import { useEffect, useState } from 'react'
import h1 from '../../assets/hero-1.jpg'
import h2 from '../../assets/hero-2.jpg'
import h3 from '../../assets/hero-3.jpg'
import h4 from '../../assets/hero-4.jpg'
import h5 from '../../assets/hero-5.jpg'
import Ico from '../Ico.jsx'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js'

const slides = [
  { src: h1, tag: 'Campus & land', mw: 60, place: 'Hyderabad, India' },
  { src: h2, tag: 'Data hall', mw: 40, place: 'Abu Dhabi, UAE' },
  { src: h3, tag: 'Site overview', mw: 48, place: 'Chennai, India' },
  { src: h4, tag: 'Facility design', mw: 80, place: 'Singapore' },
  { src: h5, tag: 'Construction', mw: 100, place: 'Mumbai, India' },
]
const words = ['sponsors', 'capacity buyers', 'investors', 'operators']
const checks = [
  { k: 'Land title', s: 'documented' },
  { k: 'Power sanction', s: 'pending' },
  { k: 'Permits', s: 'documented' },
]

export default function Hero() {
  const reduced = usePrefersReducedMotion()
  const [i, setI] = useState(0)
  const [w, setW] = useState(0)
  const [paused, setPaused] = useState(false)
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

          <div className="rd-float rd-float-evidence" aria-hidden="true">
            <div className="rd-float-head"><Ico name="FileCheck2" size={15} /> Evidence checklist <em>Demo</em></div>
            {checks.map((c, k) => (
              <div key={c.k} className={`rd-check is-${c.s}`} style={{ '--d': `${k * 0.35 + 0.6}s` }}>
                <Ico name={c.s === 'documented' ? 'CircleCheck' : 'CircleDashed'} size={15} />
                <span>{c.k}</span><b>{c.s}</b>
              </div>
            ))}
          </div>
          <div className="rd-float rd-float-mw" aria-hidden="true" key={i}>
            <span className="rd-float-ico"><Ico name="Zap" size={16} /></span>
            <span><strong>{s.mw} MW</strong><small>{s.place}</small></span>
          </div>

          <div className="rd-hero-dots" role="tablist" aria-label="Choose picture">
            {slides.map((sl, k) => (
              <button key={sl.tag} type="button" role="tab" aria-selected={k === i} aria-label={sl.tag} className={k === i ? 'is-on' : ''} onClick={() => setI(k)}>
                <span style={{ animationPlayState: paused ? 'paused' : 'running' }} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
