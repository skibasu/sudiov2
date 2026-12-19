import { scenes } from './scenes'
import { select } from './motion'
import { criticalAssets, load, needsLoader, rememberVisit } from './loading'
import { intro } from './intro'
import { navigation } from './navigation'

export default function init(host: HTMLElement) {
  const main = select(document, '#mainContent')
  const sections = [...main.querySelectorAll<HTMLElement>('[data-scene]')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let teardown: (() => void) | undefined
  function mount(enter = false) {
    teardown?.()
    teardown = undefined
    if (reduced.matches || !sections.length) {
      host.removeAttribute('data-pending')
      return
    }

    host.dataset.active = ''
    const scene = scenes(host, sections)
    const target =
      sections.find((section) => '#' + section.id === location.hash) ??
      sections[0]
    const events = new AbortController()
    let stopIntro: (() => void) | undefined
    let stopNavigation: (() => void) | undefined
    function unlock() {
      if (events.signal.aborted) return
      events.abort()
      stopIntro?.()
      host.removeAttribute('data-pending')
      host.removeAttribute('data-entering')
      main.inert = false
      scene.header.element.inert = false
      scene.lenis.start()
    }
    function finish() {
      if (events.signal.aborted) return
      unlock()
      rememberVisit()
      stopNavigation = navigation(host, main, sections, scene)
    }
    teardown = () => {
      stopNavigation?.()
      unlock()
      scene.destroy()
      host.removeAttribute('data-active')
    }

    if (!enter || host.hasAttribute('data-skip-intro')) {
      finish()
      return
    }
    const assets = criticalAssets(target, scene.ready[sections.indexOf(target)])
    if (!needsLoader(host, assets.images)) {
      if (location.hash === '#' + target.id) scene.jump(target)
      void Promise.allSettled(assets.tasks)
      finish()
      return
    }
    host.dataset.pending = ''
    host.dataset.entering = ''
    main.inert = true
    scene.header.element.inert = true
    scene.lenis.stop()
    scene.jump(target)
    const { signal } = events
    const timeout = window.setTimeout(finish, 10000)
    signal.addEventListener('abort', () => clearTimeout(timeout), {
      once: true
    })
    window.addEventListener(
      'keydown',
      (event) => {
        if (['Escape', 'Tab', 'PageDown', 'ArrowDown', ' '].includes(event.key))
          finish()
      },
      { signal }
    )
    window.addEventListener('hashchange', finish, { signal })
    window.addEventListener('wheel', finish, { signal, passive: true })
    window.addEventListener('touchstart', finish, { signal, passive: true })
    scene.header.element.addEventListener('pointerdown', finish, { signal })
    const arrive = () => {
      scene.jump(target)
      stopIntro = intro(host, scene, target, finish)
      // A mobile toolbar can change viewport height without reflowing the title.
      const width = innerWidth
      window.addEventListener(
        'resize',
        () => {
          if (innerWidth !== width) finish()
        },
        { signal }
      )
    }
    signal.addEventListener('abort', load(host, assets.tasks, arrive), {
      once: true
    })
  }
  const restart = () => mount(false)
  const suspend = () => {
    teardown?.()
    teardown = undefined
  }
  const restore = (event: PageTransitionEvent) => {
    if (event.persisted) restart()
  }
  reduced.addEventListener('change', restart)
  window.addEventListener('pagehide', suspend)
  window.addEventListener('pageshow', restore)
  mount(true)
  return () => {
    reduced.removeEventListener('change', restart)
    window.removeEventListener('pagehide', suspend)
    window.removeEventListener('pageshow', restore)
    suspend()
  }
}
