import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import autoprefixer from 'autoprefixer'
import flynt from './vite-plugin-flynt'
import FullReload from 'vite-plugin-full-reload'
import fs from 'fs'

const wordpressHost = 'http://sudiov2.local'

const dest = './dist'
const entries = [
  './assets/main.ts',
  './assets/sudio.css',
  './assets/print.scss',
  './assets/editor-style.css'
]
const watchFiles = [
  '*.php',
  'templates/**/*',
  'lib/**/*',
  'inc/**/*',
  './Components/**/*.{php,twig}'
]

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const host = env.VITE_DEV_SERVER_HOST || wordpressHost
  const isSecure =
    host.indexOf('https://') === 0 &&
    (env.VITE_DEV_SERVER_KEY || env.VITE_DEV_SERVER_CERT)

  return {
    base: './',
    css: {
      devSourcemap: true,
      postcss: {
        plugins: [autoprefixer()]
      }
    },
    resolve: {
      alias: {
        '@': __dirname
      }
    },
    plugins: [tailwindcss(), flynt({ dest, host }), FullReload(watchFiles)],
    server: {
      cors: { origin: new URL(host).origin },
      https: isSecure
        ? {
            key: fs.readFileSync(env.VITE_DEV_SERVER_KEY),
            cert: fs.readFileSync(env.VITE_DEV_SERVER_CERT)
          }
        : false,
      host: 'localhost' // preserve conflicts with IpV6
    },
    build: {
      manifest: true, // generate manifest.json in outDir
      outDir: dest,
      assetsInlineLimit: 0, // disable assets inlining
      rollupOptions: {
        input: entries // overwrite default .html entry
      }
    }
  }
})
