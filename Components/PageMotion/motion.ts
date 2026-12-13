import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(CustomEase, ScrollTrigger, SplitText)

export const ease = {
  reveal: CustomEase.create('sudioReveal', '0.19, 1, 0.22, 1'),
  glass: CustomEase.create('sudioGlass', '0.65, 0, 0.22, 1'),
  transition: CustomEase.create('sudioTransition', '0.76, 0, 0.24, 1'),
  interaction: CustomEase.create('sudioInteraction', '0.22, 0.68, 0.25, 1')
}

export const timing = {
  fly: 0.45,
  link: 0.35,
  stagger: 0.12,
  wave: 0.8,
  cover: 0.42,
  headerIn: 0.55,
  headerOut: 0.28
}

export function select<T extends Element = HTMLElement>(
  root: ParentNode,
  selector: string
): T {
  const match = root.querySelector<T>(selector)
  if (!match) throw new Error('Missing motion element: ' + selector)
  return match
}

export const clamp = gsap.utils.clamp(0, 1)
export const rem = () =>
  parseFloat(getComputedStyle(document.documentElement).fontSize)
export { gsap, ScrollTrigger, SplitText }
