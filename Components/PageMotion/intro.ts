import { ease, gsap, select, SplitText, timing } from './motion'
import { wave } from './wave'
import type { Scenes } from './scenes'

export function intro(
  host: HTMLElement,
  scene: Scenes,
  section: HTMLElement,
  done: () => void
) {
  const { logo, links } = scene.header
  const mark = select(host, '.sudio-loader-mark')
  const curtain = select(host, '.sudio-curtain')
  const home = section.id === 'home'
  const timeline = gsap.timeline({
    defaults: { ease: 'power2.out' },
    onComplete: done
  })
  const effect = wave(curtain)
  let split: SplitText | undefined
  const state = { progress: 0 }
  const animated: HTMLElement[] = []
  if (home) {
    const from = mark.getBoundingClientRect()
    const to = logo.getBoundingClientRect()
    const hero = select(section, '.sudio-hero')
    const title = select(hero, 'h1')
    const art = hero.querySelector<HTMLElement>('.sudio-hero-art')
    const copy = [...hero.querySelectorAll<HTMLElement>(':scope > div > *')]
    const cards = [
      ...section.querySelectorAll<HTMLElement>('.sudio-services > div')
    ]
    const menu = links.filter((link) => link.closest('ul')!.offsetWidth > 1)
    animated.push(...copy, ...cards, ...menu)
    if (art) animated.push(art)
    gsap.set(logo, { visibility: 'hidden' })
    host.classList.add('is-arriving')
    timeline.to(
      mark,
      {
        x: to.left - from.left,
        y: to.top - from.top,
        scaleX: to.width / from.width,
        scaleY: to.height / from.height,
        transformOrigin: '0 0',
        duration: timing.fly,
        ease: ease.interaction
      },
      0
    )
    timeline.set(logo, { visibility: 'visible' })
    timeline.set(mark, { visibility: 'hidden' })
    if (menu.length)
      timeline.from(
        menu,
        {
          autoAlpha: 0,
          ease: ease.reveal,
          yPercent: -80,
          duration: timing.link,
          stagger: timing.stagger
        },
        timing.fly + 0.01
      )
    timeline.addLabel('reveal')
    split = SplitText.create(title, {
      type: 'words',
      mask: 'words',
      wordsClass: 'sudio-word',
      aria: 'auto'
    })
    gsap.set([...animated, ...split.words], {
      willChange: 'transform, opacity'
    })
    timeline.from(
      split.words,
      { yPercent: 110, duration: 0.85, stagger: 0.035 },
      'reveal+=0.55'
    )
    if (art)
      timeline.from(
        art,
        { opacity: 0, scale: 1.04, duration: 1.05 },
        'reveal+=0.65'
      )
    if (copy.length)
      timeline.from(
        copy,
        { opacity: 0, y: '1rem', duration: 0.72, stagger: 0.07 },
        'reveal+=0.8'
      )
    if (cards.length)
      timeline.from(
        cards,
        { opacity: 0, y: '1.5rem', duration: 0.76, stagger: 0.055 },
        'reveal+=0.95'
      )
  } else {
    timeline.to(mark, { opacity: 0, duration: 0.2 })
    timeline.addLabel('reveal')
  }
  timeline.call(
    () => {
      scene.header.element.inert = false
      host.removeAttribute('data-pending')
    },
    [],
    'reveal'
  )
  timeline.to(
    state,
    {
      progress: 1,
      duration: timing.wave,
      ease: ease.glass,
      onUpdate: () => effect.render(state.progress),
      onComplete: () => {
        curtain.hidden = true
      }
    },
    'reveal'
  )

  return () => {
    timeline.kill()
    effect.dispose()
    split?.revert()
    host.classList.remove('is-arriving')
    gsap.set(mark, {
      clearProps: 'transform,transformOrigin,visibility,opacity'
    })
    gsap.set(logo, { clearProps: 'visibility' })
    if (animated.length)
      gsap.set(animated, {
        clearProps: 'transform,opacity,visibility,willChange'
      })
  }
}
