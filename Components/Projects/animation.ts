import { gsap } from 'gsap'
import type { EmblaCarouselType } from 'embla-carousel'

export function projectMotion(
  api: EmblaCarouselType,
  projects: HTMLElement[],
  devices: HTMLElement[],
  reduced: MediaQueryList
) {
  const images = api.slideNodes().map((slide) => slide.querySelector('img'))
  const copy = projects.map((project) => Array.from(project.children))
  let timeline: gsap.core.Timeline | undefined

  function parallax() {
    if (reduced.matches) return
    const { options, slideLooper } = api.internalEngine()
    const progress = api.scrollProgress()
    const snaps = api.scrollSnapList()

    images.forEach((image, index) => {
      if (!image) return
      // Account for the slide Embla moved across the loop boundary.
      const loopPoint = options.loop
        ? slideLooper.loopPoints.find((point) => point.index === index)
        : undefined
      const distance =
        snaps[index] - progress + Math.sign(loopPoint?.target() ?? 0)
      image.style.setProperty(
        '--slide-offset',
        String(-distance * snaps.length)
      )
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
    copy.forEach((parts, index) => {
      projects[index].inert = index !== current
      gsap.set(parts, { autoAlpha: index === current ? 1 : 0, yPercent: 0 })
    })
    if (!fade) return

    const delta = current - previous
    const direction =
      Math.abs(delta) > projects.length / 2
        ? -Math.sign(delta)
        : Math.sign(delta)
    timeline = gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .from(
        devices[current],
        { opacity: 0, duration: 0.3, ease: 'sine.inOut' },
        0
      )
      .set(devices[previous], { opacity: 0 }, 0.3)
      .fromTo(
        copy[previous],
        { autoAlpha: 1 },
        {
          autoAlpha: 0,
          yPercent: -direction * 10,
          duration: 0.22
        },
        0
      )
      .from(
        copy[current],
        {
          autoAlpha: 0,
          yPercent: direction * 14,
          duration: 0.58,
          stagger: 0.08
        },
        0.16
      )
  }

  function reset() {
    images.forEach((image) => image?.style.removeProperty('--slide-offset'))
    show(false)
    parallax()
  }

  function destroy() {
    timeline?.kill()
    gsap.set(devices, { clearProps: 'opacity,zIndex' })
    images.forEach((image) => image?.style.removeProperty('--slide-offset'))
    projects.forEach((project) => (project.inert = false))
    gsap.set(copy.flat(), { clearProps: 'opacity,visibility,transform' })
  }

  api.on('scroll', parallax).on('slideFocus', parallax).on('reInit', reset)
  reset()
  return { show, destroy }
}
