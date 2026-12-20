import { ease, gsap, select, timing } from './motion'
import type { Scenes } from './scenes'
import { wave } from './wave'

export function navigation(
  host: HTMLElement,
  main: HTMLElement,
  sections: HTMLElement[],
  scene: Scenes
) {
  const events = new AbortController()
  const { signal } = events
  const curtain = select(host, '.sudio-curtain')
  const { header } = scene
  const footer =
    main.parentElement?.querySelector<HTMLElement>('[data-site-footer]')
  let transition: gsap.core.Timeline | undefined
  let effect: ReturnType<typeof wave> | undefined

  function finish() {
    if (!transition) return
    transition.kill()
    transition = undefined
    effect?.dispose()
    effect = undefined
    host.removeAttribute('data-switching')
    main.inert = false
  }
  function navigate(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return
    const link =
      event.target instanceof Element ? event.target.closest('a') : null
    if (
      !link ||
      link.target ||
      link.hasAttribute('download') ||
      !link.hash ||
      link.origin !== location.origin ||
      link.pathname !== location.pathname ||
      link.search !== location.search
    )
      return
    const section = sections.find((item) => '#' + item.id === link.hash)
    if (!section) return
    event.preventDefault()
    if (transition) return
    const focus = () => section.focus({ preventScroll: true })
    const updateHistory = () => {
      if (location.hash !== link.hash) history.pushState(null, '', link.hash)
    }
    const distance = Math.abs(section.getBoundingClientRect().top)
    if (distance < 1) {
      updateHistory()
      focus()
      return
    }
    if (!header.element.contains(link) && !footer?.contains(link)) {
      updateHistory()
      focus()
      section.scrollIntoView({ behavior: 'smooth' })
      return
    }

    const state = { progress: 1 }
    effect = wave(curtain)
    effect.render(1)
    main.inert = true
    host.dataset.switching = ''
    transition = gsap.timeline({
      onUpdate: () => effect?.render(state.progress),
      onComplete: finish
    })
    transition.to(state, {
      progress: 0,
      duration: timing.cover,
      ease: ease.glass
    })
    transition.call(() => {
      effect?.render(0)
      updateHistory()
      scene.jump(section)
      main.inert = false
      focus()
    })
    transition.to(state, {
      progress: 1,
      duration: timing.wave,
      ease: ease.glass
    })
  }
  function restore() {
    finish()
    const target = sections.find((item) => '#' + item.id === location.hash)
    if (target) scene.jump(target)
    else if (!location.hash) scene.jump(sections[0])
  }
  main.addEventListener('click', navigate, { signal })
  footer?.addEventListener('click', navigate, { signal })
  header.element.addEventListener('click', navigate, { signal })
  window.addEventListener('hashchange', restore, { signal })
  window.addEventListener('wheel', finish, { signal, passive: true })
  window.addEventListener('touchmove', finish, { signal, passive: true })
  window.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape') finish()
    },
    { signal }
  )
  return () => {
    events.abort()
    finish()
  }
}
