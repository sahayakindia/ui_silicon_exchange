import { useEffect, useMemo, useRef, useState } from 'react'
import logo from '../../assets/aidcx-logo.png'
import Ico from '../Ico.jsx'
import { moreNav, primaryNav, projects } from '../content.js'

const pages = [...primaryNav, ...moreNav].map((p) => ({ type: 'Page', label: p.label, href: p.href }))
const records = projects.map((p) => ({ type: 'Project', label: p.title, href: `/projects-1/${p.id}?section=overview`, meta: `${p.mw} MW · ${p.location}` }))

function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const input = useRef(null)
  const results = useMemo(() => {
    const t = q.trim().toLowerCase()
    const all = [...records, ...pages]
    return t ? all.filter((r) => `${r.label} ${r.meta || ''}`.toLowerCase().includes(t)) : all
  }, [q])
  useEffect(() => { if (open) { setQ(''); setIdx(0); setTimeout(() => input.current?.focus(), 10) } }, [open])
  useEffect(() => setIdx(0), [q])
  if (!open) return null
  const onKey = (e) => {
    if (e.key === 'Escape') onClose()
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, results.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)) }
    if (e.key === 'Enter' && results[idx]) window.location.href = results[idx].href
  }
  return (
    <div className="rd-cmd" role="dialog" aria-modal="true" aria-label="Search" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="rd-cmd-box" onKeyDown={onKey}>
        <label className="rd-cmd-input">
          <Ico name="Search" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects, MW, city or page…" aria-label="Search" />
          <kbd>Esc</kbd>
        </label>
        <ul className="rd-cmd-list" role="listbox">
          {results.length === 0 && <li className="rd-cmd-empty">No matches for “{q}”</li>}
          {results.map((r, i) => (
            <li key={r.href} role="option" aria-selected={i === idx}>
              <a href={r.href} className={i === idx ? 'is-active' : ''} onMouseEnter={() => setIdx(i)}>
                <span className="rd-cmd-type">{r.type}</span>
                <span className="rd-cmd-label">{r.label}</span>
                {r.meta && <span className="rd-cmd-meta">{r.meta}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)
  const [more, setMore] = useState(false)
  const [cmd, setCmd] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onKey = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setCmd(true) } }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])
  useEffect(() => { document.body.style.overflow = menu || cmd ? 'hidden' : '' }, [menu, cmd])

  return (
    <>
      <header className={`rd-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="rd-wrap rd-header-row">
          <a href="/" className="rd-logo" aria-label="AI Data Center Exchange home"><img src={logo} alt="AI Data Center Exchange" /></a>
          <nav className="rd-nav" aria-label="Primary">
            {primaryNav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
            <div className={`rd-more${more ? ' is-open' : ''}`} onMouseLeave={() => setMore(false)}>
              <button type="button" aria-expanded={more} onClick={() => setMore((v) => !v)} onMouseEnter={() => setMore(true)}>
                More <Ico name="ChevronDown" size={14} />
              </button>
              <div className="rd-more-panel">
                {moreNav.map((n) => (
                  <a key={n.href} href={n.href}>
                    <span className="rd-more-icon"><Ico name={n.icon} /></span>
                    <span><strong>{n.label}</strong><small>{n.note}</small></span>
                  </a>
                ))}
              </div>
            </div>
          </nav>
          <div className="rd-header-actions">
            <button type="button" className="rd-search-btn" onClick={() => setCmd(true)} aria-label="Search (Ctrl K)">
              <Ico name="Search" size={16} /><span>Search</span><kbd>⌘K</kbd>
            </button>
            <a href="/login" className="rd-icon-btn" aria-label="Account"><Ico name="User" size={17} /></a>
            <a href="/projects-1" className="rd-btn rd-btn-primary rd-hide-sm">List a project</a>
            <button type="button" className="rd-icon-btn rd-burger" aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}><Ico name="Menu" /></button>
          </div>
        </div>
      </header>

      <div className={`rd-drawer${menu ? ' is-open' : ''}`} aria-hidden={!menu}>
        <div className="rd-drawer-scrim" onClick={() => setMenu(false)} />
        <aside className="rd-drawer-panel" aria-label="Menu">
          <div className="rd-drawer-top">
            <img src={logo} alt="" />
            <button type="button" className="rd-icon-btn" aria-label="Close menu" onClick={() => setMenu(false)}><Ico name="X" /></button>
          </div>
          <button type="button" className="rd-search-btn rd-search-wide" onClick={() => { setMenu(false); setCmd(true) }}><Ico name="Search" size={16} /><span>Search projects…</span></button>
          <nav>
            {[...primaryNav, ...moreNav].map((n) => <a key={n.href} href={n.href} tabIndex={menu ? 0 : -1}>{n.label}<Ico name="ArrowRight" size={15} /></a>)}
          </nav>
          <a href="/projects-1" className="rd-btn rd-btn-primary rd-btn-block" tabIndex={menu ? 0 : -1}>List a project</a>
        </aside>
      </div>

      <CommandPalette open={cmd} onClose={() => setCmd(false)} />
    </>
  )
}
