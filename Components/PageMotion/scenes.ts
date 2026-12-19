import Lenis from 'lenis'
import { ScrollTrigger, gsap, clamp, rem } from './motion'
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
  const lenis = new Lenis({
    autoRaf: false,
    lerp: 0.085,
    smoothWheel: true,
    syncTouch: false,
    prevent: (element) => element instanceof HTMLTextAreaElement
  })
  const tick = (time: number) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  lenis.on('scroll', ScrollTrigger.update)
  let bounds: { top: number; height: number }[] = []
  let unit = rem()
  let viewport = innerHeight
  let width = innerWidth
  let anchored = -1
  const desktop = matchMedia('(min-width: 67.5rem)')
  function measure() {
    const resized = width !== innerWidth || viewport !== innerHeight
    const previous = anchored
    width = innerWidth
    unit = rem()
    viewport = innerHeight
    // The desktop header scales with the artwork, but section spacing stays fixed.
    const clearance =
      header.element.getBoundingClientRect().height +
      unit * (desktop.matches ? 3 : 1.5)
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
    backgrounds.panels.forEach((panel) =>
      panel.style.removeProperty('--overflow')
    )
    lenis.resize()
    if (resized && previous >= 0) {
      lenis.scrollTo(sections[previous], { immediate: true, force: true })
    }
  }

  // Scroll depth affects only the artwork, never the foreground.
  function render(immediate = false) {
    const y = Math.max(0, scrollY)
    if (innerWidth === width && innerHeight === viewport) {
      anchored = bounds.findIndex(({ top }) => Math.abs(top - y) < 1)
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

  measure()
  const trigger = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: () => render(),
    onRefresh: () => {
      measure()
      render(true)
    }
  })
  render(true)
  let frame = 0
  const observer = new ResizeObserver(() => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => trigger.refresh())
  })
  sections.forEach((section) => observer.observe(section))

  function jump(section: HTMLElement) {
    measure()
    lenis.scrollTo(section, { immediate: true, force: true })
    render(true)
  }

  return {
    header,
    jump,
    lenis,
    ready: backgrounds.ready,
    destroy() {
      observer.disconnect()
      cancelAnimationFrame(frame)
      trigger.kill()
      gsap.ticker.remove(tick)
      lenis.destroy()
      header.destroy()
      backgrounds.destroy()
      sections.forEach((section) => {
        section.style.removeProperty('--continuation-shift')
        section.style.removeProperty('scroll-margin-top')
      })
    }
  }
}

export type Scenes = ReturnType<typeof scenes>
