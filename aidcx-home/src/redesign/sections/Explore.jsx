import { useMemo, useState } from 'react'
import Ico from '../Ico.jsx'
import { evidence, projects, regionOf, steps } from '../content.js'

export function HowItWorks() {
  return (
    <section className="rd-section rd-how" id="how" aria-labelledby="rd-how-title">
      <div className="rd-wrap">
        <header className="rd-head rd-head-center" data-reveal>
          <span className="rd-kicker">How it works</span>
          <h2 id="rd-how-title">From first search to next step in four moves.</h2>
        </header>
        <ol className="rd-steps" data-reveal>
          {steps.map((s, k) => (
            <li key={s.title} style={{ '--i': k }}>
              <span className="rd-step-ico"><Ico name={s.icon} size={22} /><b>{k + 1}</b></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const STATUS = { documented: { icon: 'CircleCheck', w: 1 }, pending: { icon: 'CircleDashed', w: 0.5 }, missing: { icon: 'CircleAlert', w: 0 } }
const R = 54, C = 2 * Math.PI * R

export function EvidenceExplorer() {
  const [id, setId] = useState(projects[0].id)
  const p = projects.find((x) => x.id === id)
  const ev = evidence[id]
  const entries = Object.entries(ev)
  const score = Math.round((entries.reduce((a, [, s]) => a + STATUS[s].w, 0) / entries.length) * 100)
  const counts = entries.reduce((a, [, s]) => ({ ...a, [s]: (a[s] || 0) + 1 }), {})
  return (
    <section className="rd-section rd-explorer" aria-labelledby="rd-ex-title">
      <div className="rd-wrap">
        <header className="rd-head" data-reveal>
          <span className="rd-kicker rd-kicker-blue"><Ico name="FileCheck2" size={14} /> Try it</span>
          <h2 id="rd-ex-title">See a project's evidence at a glance.</h2>
          <p>Pick a demo project to see which items are documented, pending or missing.</p>
        </header>
        <div className="rd-ex" data-reveal>
          <div className="rd-ex-picker" role="tablist" aria-label="Demo projects">
            {projects.map((x) => (
              <button key={x.id} type="button" role="tab" aria-selected={x.id === id} className={x.id === id ? 'is-on' : ''} onClick={() => setId(x.id)}>
                <img src={x.image} alt="" />
                <span><strong>{x.location.split(',')[0]}</strong><small>{x.mw} MW</small></span>
              </button>
            ))}
          </div>
          <div className="rd-ex-card" key={id}>
            <div className="rd-ex-media">
              <img src={p.image} alt={`Illustrative image for ${p.title}`} />
              <span className="rd-badge">Demo</span>
            </div>
            <div className="rd-ex-info">
              <h3>{p.title}</h3>
              <p className="rd-ex-meta"><Ico name="MapPin" size={14} /> {p.location} <span>·</span> {p.stage}</p>
              <div className="rd-ex-split">
                <div className="rd-ex-score">
                  <svg viewBox="0 0 128 128"><circle cx="64" cy="64" r={R} className="rd-ring-track" /><circle cx="64" cy="64" r={R} className="rd-ex-ring" strokeDasharray={C} style={{ strokeDashoffset: C * (1 - score / 100) }} /></svg>
                  <div><strong>{score}%</strong><small>Evidence on file</small></div>
                </div>
                <ul className="rd-ex-list">
                  {entries.map(([k, s]) => (
                    <li key={k} className={`is-${s}`}><Ico name={STATUS[s].icon} size={16} /><span>{k}</span><b>{s}</b></li>
                  ))}
                </ul>
              </div>
              <div className="rd-ex-foot">
                <span>{counts.documented || 0} documented · {counts.pending || 0} pending · {counts.missing || 0} missing</span>
                <a href={`/projects-1/${p.id}?section=overview`} className="rd-link">Open record <Ico name="ArrowRight" size={14} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const FILTERS = ['All', 'India', 'Middle East', 'Southeast Asia']
export function Projects() {
  const [f, setF] = useState('All')
  const list = useMemo(() => projects.filter((p) => f === 'All' || regionOf[p.id] === f), [f])
  return (
    <section className="rd-section rd-projects" aria-labelledby="rd-pj-title">
      <div className="rd-wrap">
        <div className="rd-head-row" data-reveal>
          <header className="rd-head">
            <span className="rd-kicker">Featured</span>
            <h2 id="rd-pj-title">Projects to explore</h2>
          </header>
          <div className="rd-chips" role="group" aria-label="Filter by region">
            {FILTERS.map((x) => <button key={x} type="button" aria-pressed={x === f} className={x === f ? 'is-on' : ''} onClick={() => setF(x)}>{x}</button>)}
          </div>
        </div>
        <div className="rd-pj-grid">
          {list.map((p) => (
            <a key={p.id} className="rd-pj" href={`/projects-1/${encodeURIComponent(p.id)}?section=overview`}>
              <div className="rd-pj-img"><img src={p.image} alt={`Illustrative image for ${p.title}`} loading="lazy" /><span className="rd-badge">Demo</span><span className="rd-pj-mw">{p.mw} MW</span></div>
              <div className="rd-pj-body">
                <h3>{p.title}</h3>
                <p><Ico name="MapPin" size={13} /> {p.location}</p>
                <div className="rd-pj-foot"><span className="rd-stage">{p.stage}</span><Ico name="ArrowUpRight" size={16} /></div>
              </div>
            </a>
          ))}
        </div>
        <div className="rd-center"><a href="/projects-1" className="rd-btn rd-btn-ghost">View all projects <Ico name="ArrowRight" size={15} /></a></div>
        <p className="rd-fine">Source labels describe the record, not verification. Publication approval is not diligence approval.</p>
      </div>
    </section>
  )
}
