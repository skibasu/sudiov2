import { clamp, rem } from './motion'
import { backdrops } from './backdrops'
import { mountHeader } from './header'

// At 80% of a smoothstep fade, 89.6% of the outgoing artwork has faded.
// Mirror the same curve on entry so reversing scroll needs no direction state.
function backdropOpacity(travel: number) {
  const progress = clamp(1 - Math.abs(travel) * 1.8)
  return progress * progress * (3 - 2 * progress)
}

export function scenes(host: HTMLElement, sections: HTMLElement[]) {
  const header = mountHeader(host, sections[0])
  const backgrounds = backdrops(host, sections)
  let bounds: { top: number; height: number }[] = []
  let unit = rem()
  let viewport = innerHeight
  const desktop = matchMedia('(min-width: 67.5rem)')
  const contact = sections.at(-1)?.matches('[data-scene="contact"]')
    ? sections.at(-1)
    : undefined
  let scrollEnd = 0

  function measure() {
    unit = rem()
    viewport = innerHeight
    scrollEnd = document.documentElement.scrollHeight - viewport
    // The header and section padding share the same fluid rem scale.
    const clearance =
      header.element.getBoundingClientRect().height +
      unit * (desktop.matches ? 1.875 : 1.5)
    bounds = sections.map((section, index) => {
      const rect = section.getBoundingClientRect()
      const frame = section.querySelector('.sudio-frame')!
      const gap = frame.getBoundingClientRect().top - rect.top
      const margin = index ? Math.max(0, clearance - gap) : 0
      section.style.scrollMarginTop = margin / unit + 'rem'
      const panel = backgrounds.panels[index]
      panel.style.setProperty('--scene-height', rect.height / unit + 'rem')
      panel.style.removeProperty('--overflow')
      return { top: rect.top + scrollY - margin, height: rect.height }
    })
    bounds.forEach((bound, index) => {
      const next = bounds[index + 1]
      if (next) bound.height = next.top - bound.top
    })
  }

  // Scroll depth affects only the artwork, never the foreground.
  function render(immediate = false) {
    const y = Math.max(0, scrollY)
    if (contact) {
      const remaining = clamp((scrollEnd - y) / (viewport * 0.55))
      contact.style.setProperty(
        '--contact-offset',
        String(remaining * remaining * (3 - 2 * remaining))
      )
    }
    let active = 0
    bounds.forEach(({ top, height }, index) => {
      // Short sections crossfade over their own height so each anchor shows its artwork.
      const entry = Math.min(viewport, bounds[index - 1]?.height ?? viewport)
      const exit = Math.min(viewport, height)
      const entered = clamp(1 + (y - Math.round(top)) / entry)
      const exited = clamp(1 + (y - Math.round(top + height)) / exit)
      const travel = exited - (1 - entered)
      if (entered >= 0.5) active = index
      // A shared curve stays intact as the two local backgrounds fade.
      // Ease back to its design position at both section anchors.
      const strength = desktop.matches ? 2 : 1
      const shift =
        Math.abs(travel) < 1 ? Math.sin(Math.PI * travel) * strength : 0
      sections[index].style.setProperty('--continuation-shift', shift + 'rem')
      const panel = backgrounds.panels[index]
      const opacity = backdropOpacity(travel)
      const hidden = opacity === 0
      if (panel.hidden !== hidden) panel.hidden = hidden
      if (hidden) return

      if (height > viewport) {
        const remaining = Math.max(0, height - viewport - Math.max(0, y - top))
        panel.style.setProperty('--overflow', remaining / unit + 'rem')
      }
      const depth = travel * (desktop.matches ? 1 : 0.48)
      panel.style.setProperty('--depth', String(depth))
      panel.style.opacity = String(opacity)
    })
    header.update(
      sections[active].id,
      bounds[0].top + bounds[0].height - y,
      immediate
    )
  }

  function onScroll() {
    render()
  }

  function refresh() {
    measure()
    render(true)
  }

  refresh()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', refresh)
  const observer = new ResizeObserver(refresh)
  sections.forEach((section) => observer.observe(section))

  function jump(section: HTMLElement) {
    measure()
    section.scrollIntoView({ behavior: 'instant' })
    render(true)
  }

  return {
    header,
    jump,
    ready: backgrounds.ready,
    destroy() {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', refresh)
      header.destroy()
      backgrounds.destroy()
      contact?.style.removeProperty('--contact-offset')
      sections.forEach((section) => {
        section.style.removeProperty('--continuation-shift')
        section.style.removeProperty('scroll-margin-top')
      })
    }
  }
}

export type Scenes = ReturnType<typeof scenes>
