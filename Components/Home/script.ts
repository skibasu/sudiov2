import { branding, loadSlide, transition } from './slide'

const hold = 4200

export default function init(host: HTMLElement) {
  const screen = host.querySelector<HTMLElement>('[data-slides]')
  if (!screen?.dataset.slides) return
  const slides: string[] = JSON.parse(screen.dataset.slides)
  if (slides.length < 2) return

  const main = host.closest('main')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const { signal } = events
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
    events.abort()
    entrance.disconnect()
    clearTimeout(timer)
    animation?.kill()
  }
}
