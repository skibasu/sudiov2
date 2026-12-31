import { ease, gsap, select, timing } from './motion'
import type { Scenes } from './scenes'
import { wave } from './wave'

export function intro(
  host: HTMLElement,
  scene: Scenes,
  section: HTMLElement,
  done: () => void
) {
  const header = scene.header.element
  const mark = select(host, '.sudio-loader-mark')
  const home = section.id === 'home'
  const timeline = gsap.timeline({
    defaults: { ease: 'power2.out' },
    onComplete: done
  })
  const animated: HTMLElement[] = []
  gsap.set(header, { yPercent: -115 })
  timeline.to(mark, { opacity: 0, duration: 0.2 })
  const reveal = { progress: 0 }
  let effect: ReturnType<typeof wave> | undefined
  const release = () => {
    effect?.dispose()
    effect = undefined
  }
  timeline.call(() => {
    effect = wave(select(host, '.sudio-curtain'))
    host.removeAttribute('data-pending')
  })
  timeline.addLabel('reveal')
  timeline.to(reveal, {
    progress: 1,
    duration: timing.wave,
    ease: ease.glass,
    onUpdate: () => effect?.render(reveal.progress),
    onComplete: release
  })

  if (home) {
    const copy = [
      ...section.querySelectorAll<HTMLElement>(
        '.sudio-hero > h1, .sudio-hero > div'
      )
    ]
    const art = section.querySelector<HTMLElement>('.sudio-hero-art')
    const cards = [
      ...section.querySelectorAll<HTMLElement>('.sudio-services > div')
    ]
    animated.push(...copy, ...cards)
    if (art) animated.push(art)
    if (animated.length)
      gsap.set(animated, { willChange: 'transform, opacity' })

    section.style.setProperty('--hero-background-opacity', '0')
    timeline.addLabel('desk', 'reveal')
    timeline.from(copy, { opacity: 0, duration: 0.28 }, 'desk')
    if (art)
      timeline.from(art, { opacity: 0, scale: 1.04, duration: 1.05 }, 'desk')
    timeline.to(
      section,
      { '--hero-background-opacity': 1, duration: 0.7, ease: 'sine.inOut' },
      'desk'
    )
    if (cards.length)
      timeline.from(cards, {
        opacity: 0,
        y: '1.5rem',
        duration: 0.76,
        stagger: 0.055
      })
  }

  timeline.to(header, {
    yPercent: 0,
    duration: timing.headerIn,
    ease: ease.reveal
  })

  return () => {
    timeline.kill()
    release()
    section.style.removeProperty('--hero-background-opacity')
    gsap.set(mark, { clearProps: 'opacity' })
    gsap.set(header, { yPercent: 0 })
    if (animated.length)
      gsap.set(animated, {
        clearProps: 'transform,opacity,visibility,willChange'
      })
  }
}
