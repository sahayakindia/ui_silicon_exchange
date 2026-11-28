import { useEffect, useRef, useState } from 'react'
import Header from './sections/Header.jsx'
import Hero from './sections/Hero.jsx'
import { Marquee, Stats } from './sections/Stats.jsx'
import { Problem, Solution } from './sections/ProblemSolution.jsx'
import { EvidenceExplorer, HowItWorks, Projects } from './sections/Explore.jsx'
import { Cta, Faq, Footer, Roles } from './sections/Closing.jsx'
import ThemeSwitcher from './ThemeSwitcher.jsx'
import useReveal from './useReveal.js'
import { initialTheme, SHOW_SWITCHER } from './themes.js'
import './themes.css'
import './redesign.css'

export default function Redesign() {
  const root = useRef(null)
  const [theme, setTheme] = useState(initialTheme)
  useReveal(root)
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('aidcx-theme', theme) } catch { /* storage unavailable */ }
    const url = new URL(window.location.href)
    url.searchParams.set('theme', theme)
    window.history.replaceState(null, '', url)
  }, [theme])
  return (
    <div className="rd" data-theme={theme} ref={root}>
      <a className="rd-skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <Marquee />
        <Problem />
        <Solution />
        <HowItWorks />
        <EvidenceExplorer />
        <Projects />
        <Roles />
        <Faq />
        <Cta />
      </main>
      <Footer />
      {SHOW_SWITCHER && <ThemeSwitcher theme={theme} onChange={setTheme} />}
    </div>
  )
}
