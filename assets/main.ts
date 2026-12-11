import 'vite/modulepreload-polyfill'
import FlyntComponent from './scripts/FlyntComponent'

import.meta.glob([
  '../Components/**',
  '../assets/**',
  '!**/*.{js,ts}',
  '!**/*.scss',
  '!**/*.css',
  '!**/*.txt',
  '!**/*.sass',
  '!**/*.php',
  '!**/*.twig',
  '!**/screenshot.png',
  '!**/*.md'
])

window.customElements.define('flynt-component', FlyntComponent)
