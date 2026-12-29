import { gsap, select, timing } from './motion'

export function mountHeader(host: HTMLElement, home: HTMLElement) {
  const header = select(home, 'header')
  const frame = header.parentElement!
  header.classList.add('sudio-header-rail')
  host.append(header)
  const links = [...header.querySelectorAll<HTMLAnchorElement>('li a')]
  let mode: 'home' | 'fixed' | 'leaving' = 'home'
  let active = ''
  let tween: gsap.core.Tween | undefined

  function update(id: string, remaining: number, immediate: boolean) {
    if (host.hasAttribute('data-switching')) immediate = true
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
        header.classList.add('is-floating')
        if (immediate) gsap.set(header, { yPercent: 0 })
        else
          tween = gsap.fromTo(
            header,
            { yPercent: -115 },
            { yPercent: 0, ease: 'power3.out', duration: timing.headerIn }
          )
      }
    } else if (immediate) {
      if (mode !== 'home') {
        tween?.kill()
        tween = undefined
        mode = 'home'
        header.classList.remove('is-floating')
        gsap.set(header, { yPercent: 0 })
      }
    } else if (mode === 'fixed' && remaining >= innerHeight * 0.2) {
      tween?.kill()
      mode = 'leaving'
      tween = gsap.to(header, {
        yPercent: -115,
        duration: timing.headerOut,
        ease: 'power3.out',
        onComplete: () => {
          mode = 'home'
          header.classList.remove('is-floating')
          gsap.set(header, { yPercent: 0 })
        }
      })
    }
  }
  return {
    element: header,
    update,
    destroy() {
      tween?.kill()
      header.classList.remove('sudio-header-rail', 'is-floating')
      gsap.set(header, { clearProps: 'transform' })
      links.forEach((link) => link.removeAttribute('aria-current'))
      frame.prepend(header)
    }
  }
}
