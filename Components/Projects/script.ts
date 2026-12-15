import EmblaCarousel from 'embla-carousel'
import { gsap } from 'gsap'
import { projectMotion } from './animation'

export default function init(gallery: HTMLElement) {
  const projects = Array.from(
    gallery.querySelectorAll<HTMLElement>('.sudio-project')
  )
  if (projects.length < 2) return

  // Keep the server-rendered articles readable without JS. Only images travel on the track.
  const slides = projects.map(
    (project) => project.querySelector<HTMLElement>('.sudio-preview')!
  )
  const viewport = document.createElement('div')
  viewport.className = 'sudio-viewport'
  viewport.toggleAttribute('data-peek', projects.length > 2)
  const track = document.createElement('div')
  track.append(...slides)
  viewport.append(track)
  const controls = gallery.querySelector<HTMLElement>('.sudio-controls')!
  controls.before(viewport)
  gallery.dataset.carousel = ''
  const dots = Array.from(
    controls.querySelectorAll<HTMLButtonElement>('.sudio-track button')
  )
  const counter = controls.querySelector<HTMLElement>('[data-counter]')!
  const status = document.createElement('span')
  status.className = 'sr-only'
  status.setAttribute('role', 'status')
  gallery.append(status)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const { signal } = events
  const api = EmblaCarousel(viewport, {
    axis: 'y',
    align: 'center',
    loop: true,
    dragFree: true,
    breakpoints: {
      '(prefers-reduced-motion: reduce)': { duration: 0, dragFree: false }
    }
  })
  const devices = Array.from(
    gallery.querySelectorAll<HTMLElement>('[data-device-set]')
  )
  const motion = projectMotion(api, projects, devices, reduced)

  function update() {
    const index = api.selectedScrollSnap()
    dots.forEach((dot, i) =>
      dot.setAttribute('aria-pressed', String(i === index))
    )
    slides.forEach((slide, i) =>
      slide.setAttribute('aria-hidden', String(i !== index))
    )
    const title = projects[index].querySelector('h3')!.textContent!.trim()
    const number = (value: number) => String(value).padStart(2, '0')
    counter.textContent = `${number(index + 1)} / ${number(projects.length)}`
    status.textContent = `${title}, ${index + 1} z ${projects.length}`
  }

  api
    .on('select', () => {
      update()
      motion.show(true)
      if (!reduced.matches && counter.offsetWidth) {
        gsap.fromTo(
          counter,
          { opacity: 0.4, yPercent: 12 },
          {
            opacity: 1,
            yPercent: 0,
            duration: 0.35,
            overwrite: true
          }
        )
      }
    })
    .on('reInit', update)
  update()

  const previous = () => api.scrollPrev(reduced.matches)
  const next = () => api.scrollNext(reduced.matches)
  controls
    .querySelector('[data-direction="previous"]')!
    .addEventListener('click', previous, { signal })
  controls
    .querySelector('[data-direction="next"]')!
    .addEventListener('click', next, { signal })
  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => api.scrollTo(index, reduced.matches), {
      signal
    })
  })
  controls.addEventListener(
    'keydown',
    (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
        return
      const actions: Record<string, () => void> = {
        ArrowUp: previous,
        ArrowLeft: previous,
        ArrowDown: next,
        ArrowRight: next,
        Home: () => api.scrollTo(0, reduced.matches),
        End: () => api.scrollTo(projects.length - 1, reduced.matches)
      }
      const action = actions[event.key]
      if (!action) return
      event.preventDefault()
      action()
      if (dots.includes(event.target as HTMLButtonElement)) {
        dots[api.selectedScrollSnap()].focus({ preventScroll: true })
      }
    },
    { signal }
  )

  return () => {
    events.abort()
    gsap.killTweensOf(counter)
    gsap.set(counter, { clearProps: 'opacity,transform' })
    motion.destroy()
    api.destroy()
    status.remove()
    slides.forEach((slide, index) => {
      slide.removeAttribute('aria-hidden')
      projects[index].firstElementChild!.after(slide)
    })
    viewport.remove()
    delete gallery.dataset.carousel
  }
}
