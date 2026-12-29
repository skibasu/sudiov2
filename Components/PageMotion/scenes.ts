import { rem } from './motion'
import { mountHeader } from './header'

export function scenes(host: HTMLElement, sections: HTMLElement[]) {
  const header = mountHeader(host, sections[0])
  let bounds: { top: number; height: number }[] = []
  const desktop = matchMedia('(min-width: 67.5rem)')

  function measure() {
    const unit = rem()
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
      return { top: rect.top + scrollY - margin, height: rect.height }
    })
    bounds.forEach((bound, index) => {
      const next = bounds[index + 1]
      if (next) bound.height = next.top - bound.top
    })
  }

  function render(immediate = false) {
    const y = Math.max(0, scrollY)
    let active = 0
    bounds.forEach(({ top }, index) => {
      const entry = Math.min(
        innerHeight,
        bounds[index - 1]?.height ?? innerHeight
      )
      if (y >= Math.round(top) - entry / 2) active = index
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
    destroy() {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', refresh)
      header.destroy()
      sections.forEach((section) =>
        section.style.removeProperty('scroll-margin-top')
      )
    }
  }
}

export type Scenes = ReturnType<typeof scenes>
