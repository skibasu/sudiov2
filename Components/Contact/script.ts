import { trackDesk } from '../../assets/scripts/trackDesk'

export default function init(component: HTMLElement) {
  const section = component.closest<HTMLElement>('#kontakt')
  if (!section) return

  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  trackDesk(component.querySelector('.sudio-phone'), reduced, events.signal)

  if (
    CSS.supports(
      '(animation-timeline: --contact) and (animation-range: entry-crossing 0%)'
    )
  )
    return () => events.abort()

  const update = () => {
    const { top, height } = section.getBoundingClientRect()
    if (!height) return
    const progress = Math.max(0, Math.min(1, (innerHeight - top) / height))
    section.style.setProperty('--contact-progress', String(progress * 100))
  }
  const stop = () => {
    window.removeEventListener('scroll', update)
    window.removeEventListener('resize', update)
    section.style.removeProperty('--contact-progress')
  }
  const refresh = () => {
    stop()
    if (reduced.matches) return
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
  }
  const observer = new ResizeObserver(refresh)
  observer.observe(section)
  reduced.addEventListener('change', refresh)
  return () => {
    events.abort()
    observer.disconnect()
    reduced.removeEventListener('change', refresh)
    stop()
  }
}
