export default function init(background: HTMLElement) {
  const section = background.closest('.sudio-screen')
  const desk = section?.querySelector('.sudio-faq-art')
  const button = section?.querySelector('.sudio-button')
  if (!desk) return

  const refresh = () => {
    const { top, height } = background.getBoundingClientRect()
    if (!height) return
    // Measure the fixed layout box, independent of the animated video inside it.
    const deskTop = desk.getBoundingClientRect().top - top
    background.style.setProperty('--desk-top', `${deskTop}px`)
    if (button) {
      const bottom = button.getBoundingClientRect().bottom - top
      background.style.setProperty('--button-bottom', `${bottom}px`)
    }
  }

  const observer = new ResizeObserver(refresh)
  observer.observe(background)
  observer.observe(desk)
  if (button) observer.observe(button)
  return () => {
    observer.disconnect()
    background.style.removeProperty('--desk-top')
    background.style.removeProperty('--button-bottom')
  }
}
