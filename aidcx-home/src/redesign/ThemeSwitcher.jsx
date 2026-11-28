import { useState } from 'react'
import { THEMES } from './themes.js'

// Floating picker for reviewing the design options. Hidden when SHOW_SWITCHER is false.
export default function ThemeSwitcher({ theme, onChange }) {
  const [open, setOpen] = useState(() => window.innerWidth > 900)
  return (
    <div className={`rd-switch${open ? ' is-open' : ''}`}>
      <button type="button" className="rd-switch-toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span className="rd-switch-dots">{THEMES.find((t) => t.id === theme).swatch.map((c) => <i key={c} style={{ background: c }} />)}</span>
        Design options
      </button>
      {open && (
        <div className="rd-switch-list" role="radiogroup" aria-label="Design option">
          {THEMES.map((t, k) => (
            <button key={t.id} type="button" role="radio" aria-checked={t.id === theme} className={t.id === theme ? 'is-on' : ''} onClick={() => onChange(t.id)}>
              <span className="rd-switch-sw">{t.swatch.map((c) => <i key={c} style={{ background: c }} />)}</span>
              <span><strong>{k + 1}. {t.name}</strong><small>{t.note}</small></span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
