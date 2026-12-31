import { gsap } from 'gsap'

export default function init(host: HTMLElement) {
  const button = host.querySelector<HTMLButtonElement>('[data-open-menu]')
  const panel = host.querySelector<HTMLDialogElement>('.sudio-mobile-menu')
  const menu = panel?.querySelector('nav')
  const shade = panel?.querySelector<HTMLElement>('[data-menu-shade]')
  const surface = panel?.querySelector<HTMLElement>('[data-menu-surface]')
  if (!button || !panel || !menu || !shade || !surface) return

  const events = new AbortController()
  const { signal } = events
  const desktop = matchMedia('(min-width: 67.5rem)')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const rows = menu.querySelectorAll('li')
  const headerIn = 0.18
  let animation: gsap.core.Timeline | undefined
  let closing = false

  const reset = () => {
    animation?.kill()
    animation = undefined
    gsap.set(menu, { clearProps: 'transform' })
    gsap.set([surface, shade, ...rows], { clearProps: 'opacity' })
  }
  const close = () => {
    if (!panel.open) return
    reset()
    panel.close()
    closing = false
    button.setAttribute('aria-expanded', 'false')
  }
  const dismiss = () => {
    if (reduced.matches) return close()
    if (closing || !panel.open) return
    closing = true
    const slideOut = animation && animation.time() > headerIn ? 0.24 : 0
    animation?.kill()
    animation = gsap
      .timeline({ onComplete: close })
      .to(menu, { yPercent: -100, duration: slideOut, ease: 'power2.inOut' })
      .to(shade, { opacity: 0, duration: slideOut }, 0)
      .to(surface, { opacity: 0, duration: 0.14, ease: 'sine.inOut' })
  }

  host.setAttribute('data-menu-ready', '')
  button.addEventListener(
    'click',
    () => {
      panel.showModal()
      button.setAttribute('aria-expanded', 'true')
      menu.scrollTop = 0
      if (reduced.matches) return
      gsap.set(menu, { yPercent: -100 })
      gsap.set([surface, shade, ...rows], { opacity: 0 })
      animation = gsap
        .timeline()
        .to(surface, { opacity: 1, duration: headerIn, ease: 'sine.inOut' })
        .addLabel('slide')
        .to(menu, { yPercent: 0, duration: 0.42, ease: 'power2.out' }, 'slide')
        .to(shade, { opacity: 1, duration: 0.3 }, 'slide')
        .to(rows, { opacity: 1, stagger: 0.04, duration: 0.2 }, 'slide+=0.1')
    },
    { signal }
  )
  panel.addEventListener(
    'click',
    (event) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const link = target.closest('a')
      if (link) {
        // PageMotion moves focus after the cover phase. Native links need it immediately.
        if (link.hash && panel.closest('[data-active]')) dismiss()
        else close()
      } else if (target === shade || target.closest('[data-close-menu]')) {
        dismiss()
      }
    },
    { signal }
  )
  panel.addEventListener(
    'cancel',
    (event) => {
      event.preventDefault()
      dismiss()
    },
    { signal }
  )
  reduced.addEventListener('change', () => (closing ? close() : reset()), {
    signal
  })
  desktop.addEventListener('change', close, { signal })
  window.addEventListener('pagehide', close, { signal })
  return () => {
    events.abort()
    close()
    host.removeAttribute('data-menu-ready')
  }
}
