import { scenes } from './scenes'
import { select } from './motion'
import { criticalAssets, load, needsLoader, rememberVisit } from './loading'
import { intro } from './intro'
import { consumeAnchor, navigation } from './navigation'

export default function init(host: HTMLElement) {
  const main = select(document, '#mainContent')
  const sections = [...main.querySelectorAll<HTMLElement>('[data-scene]')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let teardown: (() => void) | undefined
  function mount(enter = false) {
    teardown?.()
    teardown = undefined
    const anchor = consumeAnchor(sections)
    if (reduced.matches || !sections.length) {
      host.removeAttribute('data-pending')
      if (!sections.length) return
      const stopNavigation = navigation(host, main, sections)
      const stopAlign = enter && anchor ? alignInitialAnchor(anchor) : undefined
      teardown = () => {
        stopAlign?.()
        stopNavigation()
      }
      return
    }

    host.dataset.active = ''
    const scene = scenes(host, sections)
    const target = anchor ?? sections[0]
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
      if (anchor) scene.jump(anchor)
      finish()
      return
    }
    const assets = criticalAssets(target)
    if (!needsLoader(host, assets.images)) {
      if (anchor) scene.jump(anchor)
      void Promise.allSettled(assets.tasks)
      finish()
      return
    }
    host.dataset.pending = ''
    host.dataset.entering = ''
    main.inert = true
    scene.header.element.inert = true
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

// Native fragment navigation can run before fonts and the project slider settle.
function alignInitialAnchor(anchor: HTMLElement) {
  const navigation = performance.getEntriesByType('navigation')[0] as
    | PerformanceNavigationTiming
    | undefined
  if (navigation?.type === 'back_forward') return
  const events = new AbortController()
  const { signal } = events
  const stop = () => events.abort()
  for (const type of [
    'wheel',
    'touchstart',
    'pointerdown',
    'keydown',
    'popstate',
    'hashchange'
  ])
    window.addEventListener(type, stop, { signal, passive: true })

  const align = async () => {
    await document.fonts.ready
    requestAnimationFrame(() => {
      if (!signal.aborted && history.state?.sudioSection === anchor.id)
        anchor.scrollIntoView({ behavior: 'instant' })
      stop()
    })
  }
  if (document.readyState === 'complete') void align()
  else window.addEventListener('load', align, { signal, once: true })
  return stop
}
