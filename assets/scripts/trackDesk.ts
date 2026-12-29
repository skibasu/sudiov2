// Older browsers without CSS view timelines use the same desk entry range.
export function trackDesk(
  desk: HTMLElement | null,
  reduced: MediaQueryList,
  signal: AbortSignal
) {
  if (CSS.supports('(timeline-scope: --desk) and (animation-range: entry)'))
    return
  const section = desk?.closest<HTMLElement>('.sudio-screen')
  if (!desk || !section) return

  // The FAQ background and desk share a single progress value.
  const progressTarget = desk.matches('.sudio-faq-art') ? section : desk
  const desktop = matchMedia('(min-width: 67.5rem)')
  const finishAtCenter = !desk.matches('.sudio-phone')
  const hasArc = desk.matches('.sudio-project-desk, .sudio-offer-art')
  const update = () => {
    const { bottom, height } = desk.getBoundingClientRect()
    const distance = Math.min(height, innerHeight)
    if (!distance) return
    const remaining = Math.max(0, (bottom - innerHeight) / distance)
    // Match cover -10% to cover 50% for the descending desks.
    const cover = (innerHeight - bottom + height) / (innerHeight + height)
    const deskRemaining = finishAtCenter ? (0.5 - cover) / 0.6 : remaining
    progressTarget.style.setProperty(
      '--desk-remaining',
      String(Math.max(0, Math.min(1, deskRemaining)))
    )
    if (!hasArc || !desktop.matches) return
    // Backgrounds follow the original entry range independently of the desks.
    section.style.setProperty(
      '--arc-remaining',
      String(Math.min(1, remaining / 1.2))
    )
    section.style.setProperty('--desk-past-entry', `${innerHeight - bottom}px`)
  }

  const stop = () => {
    window.removeEventListener('scroll', update)
    progressTarget.style.removeProperty('--desk-remaining')
    if (!hasArc) return
    section.style.removeProperty('--arc-remaining')
    section.style.removeProperty('--desk-past-entry')
  }
  const refresh = () => {
    stop()
    if (reduced.matches || !desk.offsetHeight) return
    update()
    window.addEventListener('scroll', update, { passive: true })
  }
  const observer = new ResizeObserver(refresh)
  desktop.addEventListener('change', refresh, { signal })
  observer.observe(desk)
  observer.observe(section)
  reduced.addEventListener('change', refresh, { signal })
  window.addEventListener('resize', refresh, { signal })
  signal.addEventListener('abort', () => {
    observer.disconnect()
    stop()
  })
}
