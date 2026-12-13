import { gsap } from 'gsap'

// Keep the local gradients inside isolated SVG images, as in PageMotion.
async function layer(svg: Element, shapes: Element[]) {
  const part = svg.cloneNode() as SVGSVGElement
  part.append(svg.querySelector('defs')!.cloneNode(true), ...shapes)
  const blob = new Blob([new XMLSerializer().serializeToString(part)], {
    type: 'image/svg+xml'
  })
  const image = new Image()
  image.alt = ''
  // Position every layer so opacity and masking never change the paint order.
  image.className = 'relative col-start-1 row-start-1 w-full'
  image.src = URL.createObjectURL(blob)
  try {
    await image.decode()
    return image
  } finally {
    URL.revokeObjectURL(image.src)
  }
}

export async function loadSlide(url: string, signal: AbortSignal) {
  const response = await fetch(url, { signal, cache: 'force-cache' })
  if (!response.ok) throw new Error('Slide unavailable')
  const svg = new DOMParser().parseFromString(
    await response.text(),
    'image/svg+xml'
  ).documentElement
  const background = svg.querySelector('#Background')!
  const arcs: Element[][] = []
  for (const shape of [...background.children]) {
    // Each ellipse group owns the translucent highlight that follows it.
    if (shape.localName === 'g') arcs.push([shape])
    if (shape.localName === 'path') arcs.at(-1)?.push(shape)
  }
  const [base, copy, ...curves] = await Promise.all([
    layer(svg, [background.querySelector('rect')!]),
    layer(svg, [
      svg.querySelector('#Heading')!,
      svg.querySelector('#Services')!
    ]),
    ...arcs.map((arc) => layer(svg, arc))
  ])
  for (const curve of curves) curve.classList.add('sudio-laptop-arc')
  return { base, copy, curves, svg }
}

type Slide = Awaited<ReturnType<typeof loadSlide>>

export function branding(slide: Slide) {
  const { svg } = slide
  return layer(svg, [svg.querySelector('#Sudio')!, svg.querySelector('#Menu')!])
}

export function transition(
  screen: HTMLElement,
  current: Slide,
  next: Slide,
  mark: HTMLImageElement,
  done: () => void
) {
  screen.replaceChildren(
    current.base,
    next.base,
    ...current.curves,
    ...next.curves,
    current.copy,
    next.copy,
    mark
  )
  const timeline = gsap.timeline({
    defaults: { ease: 'sine.inOut' },
    onComplete() {
      screen.replaceChildren(next.base, ...next.curves, next.copy, mark)
      done()
    }
  })
  timeline.to(current.copy, { opacity: 0, duration: 0.6 }, 0)
  timeline.to(current.curves, { opacity: 0, duration: 0.72 }, 0)
  timeline.from(next.base, { opacity: 0, duration: 0.9 }, 0)
  timeline.from(next.copy, { opacity: 0, duration: 0.88 }, 0.6)
  timeline.fromTo(
    next.curves,
    { '--arc-angle': '0deg' },
    {
      '--arc-angle': '104deg',
      duration: 1.32,
      stagger: 0.16,
      clearProps: '--arc-angle'
    },
    0.28
  )
  return timeline
}
