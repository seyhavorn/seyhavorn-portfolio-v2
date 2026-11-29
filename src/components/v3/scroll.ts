/** Smooth-scroll to a section and keep the URL hash in sync (without adding history entries). */
export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  history.replaceState(history.state, '', id === 'top' ? location.pathname : `#${id}`)
}
