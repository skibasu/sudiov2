import { trackDesk } from '../../assets/scripts/trackDesk'
import EmblaCarousel from 'embla-carousel'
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
  const track = document.createElement('div')
  track.append(...slides)
  viewport.append(track)
  const controls = gallery.querySelector<HTMLElement>('.sudio-controls')!
  controls.before(viewport)
  gallery.dataset.carousel = ''
  const dots = Array.from(
    controls.querySelectorAll<HTMLButtonElement>('.sudio-track button')
  )
  const status = document.createElement('span')
  status.className = 'sr-only'
  status.setAttribute('role', 'status')
  gallery.append(status)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const { signal } = events
  trackDesk(gallery.querySelector('.sudio-project-desk'), reduced, signal)
  const api = EmblaCarousel(viewport, {
    axis: 'y',
    align: 'center',
    loop: true,
    breakpoints: {
      '(prefers-reduced-motion: reduce)': { duration: 0 }
    }
  })
  const devices = Array.from(
    gallery.querySelectorAll<HTMLElement>('[data-device-set]')
  )
  const digits = Array.from(
    gallery.querySelectorAll<HTMLElement>('[data-digit]')
  )
  const motion = projectMotion(api, projects, devices, digits, reduced)

  function update() {
    const index = api.selectedScrollSnap()
    dots.forEach((dot, i) =>
      dot.setAttribute('aria-pressed', String(i === index))
    )
    slides.forEach((slide, i) =>
      slide.setAttribute('aria-hidden', String(i !== index))
    )
    const title = projects[index].querySelector('h3')!.textContent!.trim()
    status.textContent = `${title}, ${index + 1} z ${projects.length}`
  }

  api
    .on('select', () => {
      update()
      motion.show(true)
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
