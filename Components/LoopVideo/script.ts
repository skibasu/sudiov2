import { trackDesk } from '../../assets/scripts/trackDesk'

// A browser may decode VP9 yet paint the transparent background black.
function supportsAlpha(video: HTMLVideoElement) {
  const canvas = document.createElement('canvas')
  canvas.width = 32
  canvas.height = 18
  const context = canvas.getContext('2d')
  if (!context) return false
  try {
    context.drawImage(video, 0, 0, canvas.width, canvas.height)
    const corner = context.getImageData(0, 0, 1, 1).data[3]
    const center = context.getImageData(16, 9, 1, 1).data[3]
    return corner < 16 && center > 200
  } catch {
    return false
  }
}

export default function init(component: HTMLElement) {
  const video = component.querySelector('video')!
  const poster = component.querySelector('img')!
  const button = component.querySelector('button')!
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const events = new AbortController()
  const { signal } = events
  if (component.matches('.sudio-offer-art, .sudio-faq-art'))
    trackDesk(component, reduced, signal)
  let visible = false
  let enabled = !reduced.matches

  let checkAlpha = video.hasAttribute('data-alpha')

  function showPoster() {
    poster.classList.remove('opacity-0')
    video.classList.add('opacity-0')
  }

  function fallback() {
    enabled = false
    video.pause()
    showPoster()
    button.hidden = true
  }

  function update() {
    button.setAttribute(
      'aria-label',
      enabled ? button.dataset.pause! : button.dataset.play!
    )
    if (!visible || !enabled) {
      video.pause()
      return
    }

    if (!video.src) video.src = video.dataset.src!
    video.muted = true
    video.play().catch((error) => {
      if (signal.aborted || error.name === 'AbortError') return
      enabled = false
      showPoster()
      update()
    })
  }

  video.addEventListener(
    'playing',
    () => {
      if (!enabled || !visible) return
      if (checkAlpha && !supportsAlpha(video)) {
        fallback()
        return
      }
      checkAlpha = false
      poster.classList.add('opacity-0')
      video.classList.remove('opacity-0')
    },
    { signal }
  )
  video.addEventListener('error', fallback, { signal })
  button.addEventListener(
    'click',
    () => {
      enabled = !enabled
      update()
    },
    { signal }
  )
  reduced.addEventListener(
    'change',
    () => {
      enabled = !reduced.matches
      if (!enabled) showPoster()
      update()
    },
    { signal }
  )

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    update()
  })
  observer.observe(component)
  button.hidden = false

  return () => {
    events.abort()
    observer.disconnect()
    button.hidden = true
    video.pause()
    showPoster()
    video.removeAttribute('src')
    video.load()
  }
}
