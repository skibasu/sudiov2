import { select } from './motion'

const assets = import.meta.glob<string>('/assets/images/backgrounds/*.svg', {
  eager: true,
  import: 'default',
  query: '?url'
})

// Keep the exported vectors in isolated images. SVG IDs never enter the page.
async function layers(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal, cache: 'force-cache' })
  if (!response.ok) throw new Error('Artwork unavailable')
  const doc = new DOMParser().parseFromString(
    await response.text(),
    'image/svg+xml'
  )
  if (doc.documentElement.localName !== 'svg')
    throw new Error('Invalid artwork')
  const serializer = new XMLSerializer()
  const images = await Promise.all(
    ['light', 'arcs', 'details'].map(async (name) => {
      const svg = doc.documentElement.cloneNode(true) as SVGSVGElement
      svg.setAttribute('preserveAspectRatio', 'none')
      for (const shape of svg.querySelectorAll(
        'svg > rect, g > rect, g > path'
      )) {
        const group =
          shape.localName === 'rect'
            ? 'light'
            : shape.hasAttribute('stroke') || shape.id.startsWith('Punkty')
              ? 'details'
              : 'arcs'
        if (group !== name) shape.remove()
      }
      if (!svg.querySelector('g > rect, g > path')) return
      const source = new Blob([serializer.serializeToString(svg)], {
        type: 'image/svg+xml'
      })
      const image = new Image()
      image.alt = ''
      image.className = 'sudio-depth-' + name
      image.src = URL.createObjectURL(source)
      try {
        await image.decode()
        return image
      } finally {
        URL.revokeObjectURL(image.src)
      }
    })
  )
  return images.filter(
    (image): image is HTMLImageElement => image !== undefined
  )
}

export function backdrops(host: HTMLElement, sections: HTMLElement[]) {
  const stage = select(host, '.sudio-backdrops')
  const panels = sections.map((section) => {
    const panel = document.createElement('div')
    panel.className = 'sudio-backdrop'
    panel.dataset.art = section.dataset.scene
    stage.append(panel)
    return panel
  })
  const tablet = matchMedia('(min-width: 46.5rem)')
  const desktop = matchMedia('(min-width: 67.5rem)')
  let requests = new AbortController()

  function refresh() {
    requests.abort()
    requests = new AbortController()
    const { signal } = requests
    const size = desktop.matches
      ? 'desktop'
      : tablet.matches
        ? 'tablet'
        : 'mobile'
    return panels.map(async (panel) => {
      const url =
        assets[`/assets/images/backgrounds/${panel.dataset.art}-${size}.svg`]
      try {
        const images = await layers(url, signal)
        if (!signal.aborted) panel.replaceChildren(...images)
      } catch {
        if (signal.aborted) return
        const image = new Image()
        image.alt = ''
        image.src = url
        panel.replaceChildren(image)
      }
    })
  }
  tablet.addEventListener('change', refresh)
  desktop.addEventListener('change', refresh)
  return {
    panels,
    ready: refresh(),
    destroy() {
      requests.abort()
      tablet.removeEventListener('change', refresh)
      desktop.removeEventListener('change', refresh)
      stage.replaceChildren()
    }
  }
}
