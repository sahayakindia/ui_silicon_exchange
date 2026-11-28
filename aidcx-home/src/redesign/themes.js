// The four design options. Content is identical; only the look changes.
// To ship one design: set DEFAULT_THEME and SHOW_SWITCHER = false.
export const THEMES = [
  { id: 'aurora', name: 'Aurora', note: 'Light · orange & blue · soft glass', swatch: ['#ed681c', '#1260ce', '#f6f9fc'] },
  { id: 'midnight', name: 'Midnight', note: 'Dark · neon cyan & violet glow', swatch: ['#22d3ee', '#8b5cf6', '#070b1a'] },
  { id: 'editorial', name: 'Editorial', note: 'Minimal · serif · black & vermilion', swatch: ['#e4572e', '#111111', '#faf8f4'] },
  { id: 'silicon', name: 'Silicon', note: 'Tech grid · mono · emerald & sky', swatch: ['#10b981', '#0ea5e9', '#f2f8f5'] },
]
export const DEFAULT_THEME = 'aurora'
export const SHOW_SWITCHER = true

export function initialTheme() {
  const q = new URLSearchParams(window.location.search).get('theme')
  if (THEMES.some((t) => t.id === q)) return q
  try { const s = localStorage.getItem('aidcx-theme'); if (THEMES.some((t) => t.id === s)) return s } catch { /* storage unavailable */ }
  return DEFAULT_THEME
}
