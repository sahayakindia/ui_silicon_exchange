import { useEffect } from 'react'

// Adds .is-in to every [data-reveal] element the first time it scrolls into view.
export default function useReveal(root) {
  useEffect(() => {
    const els = root.current?.querySelectorAll('[data-reveal]') ?? []
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) } }),
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [root])
}
