import { gsap, select, clamp } from './motion'

const visitKey = 'sudio:visited'

export function rememberVisit() {
  try {
    localStorage.setItem(visitKey, '1')
  } catch {
    // Private storage may be unavailable.
  }
}

export function criticalAssets(section: HTMLElement) {
  const images = Array.from(section.querySelectorAll('img'))
  const tasks: Promise<unknown>[] = [document.fonts.ready]
  // Wait for the selected responsive artwork without fetching other breakpoints.
  for (const pseudo of [section.id === 'home' ? '::before' : null, '::after']) {
    const background = getComputedStyle(section, pseudo).backgroundImage
    const url = background.match(/^url\(["']?(.+?)["']?\)$/)?.[1]
    if (!url) continue
    const image = new Image()
    image.src = url
    tasks.push(image.decode())
  }
  for (const image of images) {
    image.loading = 'eager'
    tasks.push(image.decode())
  }
  return { tasks, images }
}

export function needsLoader(host: HTMLElement, images: HTMLImageElement[]) {
  if (host.hasAttribute('data-pending')) return true
  if (host.dataset.environment !== 'production') return false
  const navigation = performance.getEntriesByType('navigation')[0] as
    | PerformanceNavigationTiming
    | undefined
  if (navigation && navigation.transferSize > 0) return true
  // A transfer in progress does not have a Resource Timing entry yet.
  if (
    images.some((image) => !image.complete) ||
    document.fonts.status === 'loading'
  )
    return true
  const sources = new Set(images.map((image) => image.currentSrc || image.src))
  return performance.getEntriesByType('resource').some((entry) => {
    const resource = entry as PerformanceResourceTiming
    return (
      resource.transferSize > 0 &&
      (sources.has(entry.name) ||
        /\/(?:main|script|sudio|(?:home|projects|contact|faq|offer)-(?:desktop|tablet|mobile))-[^/]+\.(?:css|js|svg)$|\.(?:woff2?|ttf)$/.test(
          entry.name
        ))
    )
  })
}

// Count completed work, including failed requests. Never wait for below-fold media.
export function load(
  host: HTMLElement,
  tasks: Promise<unknown>[],
  done: () => void
) {
  const pens = [...select(host, '.sudio-loader').querySelectorAll('mask path')]
  let completed = 0
  let stopped = false
  const state = { progress: 0 }
  const draw = () =>
    pens.forEach((pen, i) => {
      const amount = clamp(state.progress * 2 - i)
      pen.setAttribute('stroke-dashoffset', String(1 - amount))
      pen.setAttribute('opacity', amount ? '1' : '0')
    })
  const finish = () => {
    if (stopped) return
    stopped = true
    clearTimeout(deadline)
    gsap.killTweensOf(state)
    state.progress = 1
    draw()
    done()
  }
  const deadline = window.setTimeout(finish, 6000)
  const advance = () => {
    if (stopped) return
    const progress = ++completed / tasks.length
    gsap.to(state, {
      progress,
      duration: 0.24,
      ease: 'power1.out',
      overwrite: true,
      onUpdate: draw,
      onComplete: progress === 1 ? finish : undefined
    })
  }
  draw()
  for (const task of tasks) task.then(advance, advance)
  return () => {
    stopped = true
    clearTimeout(deadline)
    gsap.killTweensOf(state)
  }
}
