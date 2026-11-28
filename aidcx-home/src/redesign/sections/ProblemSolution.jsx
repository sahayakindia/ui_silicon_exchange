import { useEffect, useState } from 'react'
import Ico from '../Ico.jsx'
import { problems, projects, workflows } from '../content.js'
import usePrefersReducedMotion from '../../hooks/usePrefersReducedMotion.js'

export function Problem() {
  return (
    <section className="rd-section rd-problem" aria-labelledby="rd-problem-title">
      <div className="rd-wrap">
        <header className="rd-head" data-reveal>
          <span className="rd-kicker rd-kicker-orange"><Ico name="AlertTriangle" size={14} /> The problem</span>
          <h2 id="rd-problem-title">AI infrastructure is hard to discover — and even harder to trust.</h2>
          <p>A project may claim GPU-ready capacity, secured power and land. But is the power sanctioned? Are permits in place? Is there real demand? Buyers and investors need evidence, not just a compelling presentation.</p>
        </header>
        <ol className="rd-flow" style={{ '--n': problems.length }}>
          {problems.map((p, k) => (
            <li key={p.title} style={{ '--i': k }} data-reveal>
              <a href={p.href} className="rd-flow-card">
                <span className="rd-flow-num">0{k + 1}</span>
                <span className="rd-flow-icon"><Ico name={p.icon} size={22} /></span>
                <h3>{p.title}</h3>
                <p>{p.detail}</p>
                <span className="rd-flow-bar" />
              </a>
              {k < problems.length - 1 && <span className="rd-flow-link" aria-hidden="true"><i /></span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* Small mock screens shown beside each solution tab */
function Preview({ k }) {
  if (k === 0) return (
    <div className="rd-pv">
      <div className="rd-pv-search"><Ico name="Search" size={15} /> 50+ MW in India</div>
      {projects.slice(0, 3).map((p) => (
        <div className="rd-pv-row" key={p.id}><img src={p.image} alt="" /><span><b>{p.title}</b><small>{p.stage}</small></span><em>{p.mw} MW</em></div>
      ))}
    </div>
  )
  if (k === 1) return (
    <div className="rd-pv">
      {[['Land title', 'documented'], ['Power sanction', 'pending'], ['Environmental permit', 'missing'], ['Fibre connectivity', 'documented'], ['Anchor customer', 'pending']].map(([a, s]) => (
        <div className={`rd-pv-check is-${s}`} key={a}><Ico name={s === 'documented' ? 'CircleCheck' : s === 'pending' ? 'CircleDashed' : 'CircleAlert'} size={16} /><span>{a}</span><b>{s}</b></div>
      ))}
    </div>
  )
  if (k === 2) return (
    <div className="rd-pv rd-pv-score">
      <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" className="rd-ring-track" /><circle cx="60" cy="60" r="50" className="rd-pv-ring" /></svg>
      <div className="rd-pv-score-val"><strong>58%</strong><small>Readiness · demo</small></div>
      <ul><li><b>3</b> open questions</li><li><b>2</b> documents pending</li><li><b>1</b> missing item</li></ul>
    </div>
  )
  if (k === 3) return (
    <div className="rd-pv">
      {[['Equity', 62], ['Debt', 28], ['Grants', 10]].map(([a, v]) => (
        <div className="rd-pv-bar" key={a}><span>{a}</span><i><b style={{ width: `${v}%` }} /></i><em>{v}%</em></div>
      ))}
      <p className="rd-pv-foot">Funding need shown by the sponsor · demo</p>
    </div>
  )
  return (
    <div className="rd-pv">
      {[['H100 cluster', '512 GPUs', 'Mumbai'], ['H200 nodes', '128 GPUs', 'Singapore'], ['L40S pool', '256 GPUs', 'Hyderabad']].map(([a, b, c]) => (
        <div className="rd-pv-row rd-pv-gpu" key={a}><span className="rd-pv-chip"><Ico name="Cpu" size={16} /></span><span><b>{a}</b><small>{c}</small></span><em>{b}</em></div>
      ))}
    </div>
  )
}

export function Solution() {
  const reduced = usePrefersReducedMotion()
  const [k, setK] = useState(0)
  const [auto, setAuto] = useState(true)
  useEffect(() => {
    if (!auto || reduced) return
    const t = setInterval(() => setK((v) => (v + 1) % workflows.length), 4500)
    return () => clearInterval(t)
  }, [auto, reduced])
  const w = workflows[k]
  return (
    <section className="rd-section rd-solution" aria-labelledby="rd-solution-title">
      <div className="rd-wrap">
        <header className="rd-head" data-reveal>
          <span className="rd-kicker rd-kicker-teal"><Ico name="Lightbulb" size={14} /> Our solution</span>
          <h2 id="rd-solution-title">Project discovery and evidence review in one exchange.</h2>
          <p>Review location, capacity target, documents and open questions together. Use it to decide what to investigate next, not as a substitute for independent diligence.</p>
        </header>
        <div className="rd-sol" data-reveal>
          <div className="rd-sol-tabs" role="tablist" aria-label="What you can do">
            {workflows.map((x, i) => (
              <button key={x.title} type="button" role="tab" aria-selected={i === k} className={i === k ? 'is-on' : ''}
                onClick={() => { setK(i); setAuto(false) }}>
                <span className="rd-sol-ico"><Ico name={x.icon} size={18} /></span>
                <span><strong>{x.title}</strong><small>{x.detail}</small></span>
                {i === k && auto && !reduced && <span className="rd-sol-timer" key={k} />}
              </button>
            ))}
          </div>
          <div className="rd-sol-stage" role="tabpanel" aria-label={w.title}>
            <div className="rd-sol-window">
              <div className="rd-sol-chrome"><i /><i /><i /><span>aidatacenterexchange.co.in{w.href}</span></div>
              <div className="rd-sol-body" key={k}><Preview k={k} /></div>
            </div>
            <a href={w.href} className="rd-btn rd-btn-dark">{w.title} <Ico name="ArrowUpRight" size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
