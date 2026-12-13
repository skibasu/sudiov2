import { gsap, select, timing, rem } from './motion'

export function mountHeader(host: HTMLElement, home: HTMLElement) {
  const rail = select(host, '.sudio-header-rail')
  const header = select(home, 'header')
  const slot = document.createElement('div')
  header.replaceWith(slot)
  select(rail, '.sudio-frame').append(header)
  const links = [...header.querySelectorAll<HTMLAnchorElement>('li a')]
  const logo = select(header, 'nav > a')
  let unit = rem()
  const measure = () => {
    unit = rem()
    slot.style.height = header.offsetHeight / unit + 'rem'
  }
  measure()
  const observer = new ResizeObserver(measure)
  observer.observe(header)
  const move = gsap.quickSetter(rail, 'y', 'rem')
  let mode: 'home' | 'fixed' | 'leaving' = 'home'
  let active = ''
  let tween: gsap.core.Tween | undefined

  function update(id: string, remaining: number, immediate: boolean) {
    if (active !== id) {
      active = id
      links.forEach((link) => {
        if (link.hash === '#' + id)
          link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
    }
    if (remaining <= innerHeight * 0.08) {
      if (mode !== 'fixed' || immediate) {
        tween?.kill()
        mode = 'fixed'
        rail.classList.add('is-floating')
        if (immediate) gsap.set(rail, { yPercent: 0, y: 0 })
        else
          tween = gsap.fromTo(
            rail,
            { yPercent: -115, y: 0 },
            { yPercent: 0, ease: 'power3.out', duration: timing.headerIn }
          )
      }
    } else if (mode === 'home' || immediate) {
      if (mode !== 'home') {
        tween?.kill()
        tween = undefined
        mode = 'home'
        rail.classList.remove('is-floating')
        gsap.set(rail, { yPercent: 0 })
      }
      move(-Math.max(0, scrollY) / unit)
    } else if (mode === 'fixed' && remaining >= innerHeight * 0.2) {
      tween?.kill()
      mode = 'leaving'
      tween = gsap.to(rail, {
        yPercent: -115,
        duration: timing.headerOut,
        ease: 'power3.out',
        onComplete: () => {
          mode = 'home'
          rail.classList.remove('is-floating')
          gsap.set(rail, { yPercent: 0, y: -Math.max(0, scrollY) })
        }
      })
    }
  }
  return {
    element: header,
    links,
    logo,
    update,
    measure,
    destroy() {
      observer.disconnect()
      tween?.kill()
      rail.classList.remove('is-floating')
      gsap.set(rail, { clearProps: 'transform' })
      links.forEach((link) => link.removeAttribute('aria-current'))
      slot.replaceWith(header)
    }
  }
}
