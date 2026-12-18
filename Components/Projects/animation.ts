import { gsap } from 'gsap'
import type { EmblaCarouselType } from 'embla-carousel'

export function projectMotion(
  api: EmblaCarouselType,
  projects: HTMLElement[],
  devices: HTMLElement[],
  digits: HTMLElement[],
  reduced: MediaQueryList
) {
  const slides = api.slideNodes()
  let timeline: gsap.core.Timeline | undefined

  function parallax() {
    if (reduced.matches) return
    const { options, slideLooper, scrollSnaps, offsetLocation } =
      api.internalEngine()
    const step = scrollSnaps[0] - scrollSnaps[1]

    slides.forEach((slide, index) => {
      // Account for the slide Embla moved across the loop boundary.
      const loopPoint = options.loop
        ? slideLooper.loopPoints.find((point) => point.index === index)
        : undefined
      const position = offsetLocation.get() + (loopPoint?.target() ?? 0)
      const offset = String((scrollSnaps[index] - position) / step)
      slide.style.setProperty('--slide-offset', offset)
      projects[index].style.setProperty('--slide-offset', offset)
    })
  }

  function clearOffsets() {
    slides.forEach((slide, index) => {
      slide.style.removeProperty('--slide-offset')
      projects[index].style.removeProperty('--slide-offset')
    })
  }

  function show(animate: boolean) {
    const current = api.selectedScrollSnap()
    const previous = api.previousScrollSnap()
    timeline?.kill()
    // Keep the outgoing screens opaque underneath the incoming set.
    const fade = animate && !reduced.matches && previous !== current
    gsap.set(devices, {
      opacity: (index) =>
        Number(index === current || (fade && index === previous)),
      zIndex: (index) => Number(index === current)
    })
    projects.forEach((project, index) => {
      project.inert = index !== current
    })
    const number = (index: number) =>
      String(index + 1).padStart(digits.length, '0')
    const before = number(previous)
    const after = number(current)
    const rolling: Element[] = []
    digits.forEach((digit, index) => {
      const [incoming, outgoing] = digit.children
      const changed = fade && before[index] !== after[index]
      incoming.textContent = after[index]
      outgoing.textContent = changed ? before[index] : ''
      gsap.set(incoming, { yPercent: changed ? 100 : 0 })
      gsap.set(outgoing, { yPercent: 0 })
      if (changed) rolling.push(incoming, outgoing)
    })
    if (!fade) return

    timeline = gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .to(rolling, { yPercent: '-=100', duration: 0.65, ease: 'sine.inOut' }, 0)
      .from(
        devices[current],
        { opacity: 0, duration: 0.3, ease: 'sine.inOut' },
        0
      )
      .set(devices[previous], { opacity: 0 }, 0.3)
  }

  function reset() {
    clearOffsets()
    show(false)
    parallax()
  }

  function destroy() {
    timeline?.kill()
    digits.forEach((digit, index) => {
      const [incoming, outgoing] = digit.children
      incoming.textContent = index === digits.length - 1 ? '1' : '0'
      outgoing.textContent = ''
      gsap.set([incoming, outgoing], { clearProps: 'transform' })
    })
    gsap.set(devices, { clearProps: 'opacity,zIndex' })
    clearOffsets()
    projects.forEach((project) => (project.inert = false))
  }

  api.on('scroll', parallax).on('slideFocus', parallax).on('reInit', reset)
  reset()
  return { show, destroy }
}
