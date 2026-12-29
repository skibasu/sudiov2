import { branding, loadSlide, transition } from './slide'

const hold = 4200

function trackHero(
  host: HTMLElement,
  reduced: MediaQueryList,
  signal: AbortSignal
) {
  if (
    CSS.supports(
      '(animation-timeline: --hero) and (animation-range: exit-crossing 0%)'
    )
  )
    return
  const hero = host.closest<HTMLElement>('#home')
  if (!hero) return

  const update = () => {
    const { top, height } = hero.getBoundingClientRect()
    if (!height) return
    const progress = String(Math.max(0, Math.min(1, -top / height)))
    if (hero.style.getPropertyValue('--hero-progress') !== progress)
      hero.style.setProperty('--hero-progress', progress)
  }
  const stop = () => {
    window.removeEventListener('scroll', update)
    hero.style.removeProperty('--hero-progress')
  }
  const refresh = () => {
    stop()
    if (reduced.matches) return
    update()
    window.addEventListener('scroll', update, { passive: true })
  }
  const observer = new ResizeObserver(refresh)
  observer.observe(hero)
  reduced.addEventListener('change', refresh, { signal })
  signal.addEventListener('abort', () => {
    observer.disconnect()
    stop()
  })
}

export default function init(host: HTMLElement) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const { signal } = events
  trackHero(host, reduced, signal)
  const stopSlides = startSlides(host, reduced, signal)
  return () => {
    events.abort()
    stopSlides?.()
  }
}

function startSlides(
  host: HTMLElement,
  reduced: MediaQueryList,
  signal: AbortSignal
) {
  const screen = host.querySelector<HTMLElement>('[data-slides]')
  if (!screen?.dataset.slides) return
  const slides: string[] = JSON.parse(screen.dataset.slides)
  if (slides.length < 2) return

  const main = host.closest('main')
  let index = 0
  let timer: number
  let current: Awaited<ReturnType<typeof loadSlide>> | undefined
  let mark: HTMLImageElement | undefined
  let animation: ReturnType<typeof transition> | undefined

  const schedule = () => {
    if (!signal.aborted) timer = window.setTimeout(advance, hold)
  }

  const advance = async () => {
    const nextIndex = (index + 1) % slides.length
    try {
      const [previous, next] = await Promise.all([
        current ?? loadSlide(slides[index], signal),
        loadSlide(slides[nextIndex], signal)
      ])
      if (signal.aborted) return
      mark ??= await branding(previous)
      if (signal.aborted) return
      index = nextIndex
      current = next
      if (reduced.matches) {
        screen.replaceChildren(next.base, ...next.curves, next.copy, mark)
        schedule()
        return
      }
      animation = transition(screen, previous, next, mark, () => {
        animation = undefined
        schedule()
      })
    } catch {
      // Leave the last complete frame visible if a slide cannot be decoded.
      index = nextIndex
      schedule()
    }
  }

  // PageMotion keeps main inert until the entrance finishes or is skipped.
  const entrance = new MutationObserver(() => {
    clearTimeout(timer)
    if (!main?.inert) schedule()
  })
  if (main) entrance.observe(main, { attributeFilter: ['inert'] })
  if (!main?.inert) schedule()
  reduced.addEventListener('change', () => animation?.progress(1), { signal })

  return () => {
    entrance.disconnect()
    clearTimeout(timer)
    animation?.kill()
  }
}
