import { useState } from 'react'
import logo from '../../assets/aidcx-logo.png'
import Ico from '../Ico.jsx'
import { faqs, moreNav, primaryNav, roles } from '../content.js'

export function Roles() {
  const [k, setK] = useState(0)
  const r = roles[k]
  return (
    <section className="rd-section rd-roles" aria-labelledby="rd-roles-title">
      <div className="rd-wrap">
        <header className="rd-head rd-head-center" data-reveal>
          <span className="rd-kicker">Built for you</span>
          <h2 id="rd-roles-title">One exchange, a clear path for every role.</h2>
        </header>
        <div className="rd-roles-tabs" role="tablist" data-reveal>
          {roles.map((x, i) => (
            <button key={x.id} type="button" role="tab" aria-selected={i === k} className={i === k ? 'is-on' : ''} onClick={() => setK(i)}>
              <Ico name={x.icon} size={16} /> {x.label}
            </button>
          ))}
        </div>
        <div className="rd-role" key={r.id} role="tabpanel" data-reveal>
          <div>
            <h3>{r.title}</h3>
            <ul>{r.points.map((pt) => <li key={pt}><Ico name="CircleCheck" size={18} /> {pt}</li>)}</ul>
            <a href={r.cta.href} className="rd-btn rd-btn-primary">{r.cta.label} <Ico name="ArrowRight" size={16} /></a>
          </div>
          <div className="rd-role-art" aria-hidden="true"><Ico name={r.icon} size={64} /></div>
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section className="rd-section rd-faq" aria-labelledby="rd-faq-title">
      <div className="rd-wrap rd-faq-grid">
        <header className="rd-head" data-reveal>
          <span className="rd-kicker">FAQ</span>
          <h2 id="rd-faq-title">Questions, answered plainly.</h2>
          <p>Still unsure? <a className="rd-link" href="/overview">Read how AIDCX works <Ico name="ArrowRight" size={14} /></a></p>
        </header>
        <div className="rd-faq-list" data-reveal>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}<span className="rd-faq-plus" aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Cta() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  return (
    <section className="rd-wrap rd-cta" aria-labelledby="rd-cta-title" data-reveal>
      <div>
        <h2 id="rd-cta-title">Bring your project — or your capital — to the exchange.</h2>
        <p>Get early access and monthly notes on power, permitting and GPU supply.</p>
      </div>
      {sent ? (
        <p className="rd-cta-done" role="status"><Ico name="CircleCheck" size={20} /> Thanks — we'll be in touch at {email}.</p>
      ) : (
        <form className="rd-cta-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <label className="rd-cta-input"><Ico name="Mail" size={17} /><input type="email" required placeholder="you@company.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Work email" /></label>
          <button type="submit" className="rd-btn rd-btn-primary rd-btn-lg">Join the exchange</button>
        </form>
      )}
    </section>
  )
}

export function Footer() {
  return (
    <footer className="rd-footer">
      <div className="rd-wrap rd-footer-grid">
        <div>
          <img src={logo} alt="AI Data Center Exchange" className="rd-footer-logo" />
          <p>Project records and supporting evidence for AI infrastructure sponsors, buyers and investors.</p>
        </div>
        <nav aria-label="Platform"><h4>Platform</h4>{primaryNav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        <nav aria-label="More"><h4>Explore</h4>{moreNav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        <nav aria-label="Company"><h4>Company</h4><a href="/overview">About</a><a href="/trust-portfolio">Trust & methodology</a><a href="/contact">Contact</a><a href="/privacy">Privacy</a></nav>
      </div>
      <div className="rd-wrap rd-footer-fine">
        <p><b>About these records.</b> Demo projects are examples. Published records have been approved for display, not independently verified. MW figures are concept targets, not operational capacity. Imagery is illustrative, not financing approval or an offer to transact.</p>
        <p>© {new Date().getFullYear()} AI Data Center Exchange</p>
      </div>
    </footer>
  )
}
