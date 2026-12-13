import { clamp, rem } from './motion'

const vertex = `
  attribute vec2 position;
  void main() { gl_Position = vec4(position, 0., 1.); }
`
const fragment = `
  precision highp float;
  uniform vec2 resolution;
  uniform vec2 center;
  uniform float radius;
  uniform float density;
  void main() {
    vec2 p = vec2(gl_FragCoord.x, resolution.y - gl_FragCoord.y);
    vec2 delta = (p - center) / vec2(1.10, .95);
    float d = (length(delta) - radius) / density;
    float veil = smoothstep(-1.3, 1.3, d);
    float rim = exp(-abs(d) / 5.5) * (1. - veil);
    float shine = exp(-abs(d + 11.) / 1.6);
    vec3 glass = mix(vec3(.94, .98, .93), vec3(1., .94, .86), smoothstep(-.7,.7,delta.x / resolution.x));
    gl_FragColor = vec4(mix(glass, vec3(1.), veil), veil + .19 * rim + .12 * shine);
  }
`

function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power'
  })
  if (!gl) return
  const program = gl.createProgram()
  const buffer = gl.createBuffer()
  if (!program || !buffer) return
  function compile(type: number, source: string) {
    if (!gl || !program) return false
    const shader = gl.createShader(type)
    if (!shader) return false
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS)
  }
  const release = () => {
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }
  if (
    !compile(gl.VERTEX_SHADER, vertex) ||
    !compile(gl.FRAGMENT_SHADER, fragment)
  ) {
    release()
    return
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    release()
    return
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  )
  const position = gl.getAttribLocation(program, 'position')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const resolution = uniform('resolution'),
    center = uniform('center')
  const radius = uniform('radius'),
    density = uniform('density')
  return {
    release,
    draw(width: number, height: number, x: number, y: number, r: number) {
      const ratio = Math.min(
        devicePixelRatio,
        1.5,
        Math.sqrt(2400000 / (width * height))
      )
      const w = Math.max(1, Math.round(width * ratio)),
        h = Math.max(1, Math.round(height * ratio))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
      gl.uniform2f(resolution, w, h)
      gl.uniform2f(center, x * ratio, y * ratio)
      gl.uniform1f(radius, r * ratio)
      gl.uniform1f(density, ratio)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
  }
}

export function wave(curtain: HTMLElement) {
  const canvas = document.createElement('canvas')
  const lens = document.createElement('div')
  lens.className = 'sudio-lens'
  curtain.replaceChildren(lens, canvas)
  let renderer: ReturnType<typeof createRenderer>
  try {
    renderer = createRenderer(canvas)
  } catch {
    // Browsers can deny context access entirely.
    renderer = undefined
  }
  let progress = 0
  let width = 0,
    height = 0,
    unit = 0
  function render(value: number) {
    progress = clamp(value)
    const x = width * 0.62,
      y = height + 1.5 * unit
    const far = Math.hypot(x / 1.1, y / 0.95) + 3 * unit
    const r = (far + unit) * progress - unit
    const ellipse = `${Math.max(0, (r * 1.1) / unit)}rem ${Math.max(0, (r * 0.95) / unit)}rem at 62% calc(100% + 1.5rem)`
    if (renderer) {
      lens.style.maskImage = `radial-gradient(ellipse ${ellipse}, transparent calc(100% - .95rem), black calc(100% - .75rem), black 99%, transparent)`
      renderer.draw(width, height, x, y, r)
    } else {
      curtain.style.background =
        r <= 0
          ? 'white'
          : `radial-gradient(ellipse ${ellipse},transparent 99%,white 100%)`
    }
  }
  function resize() {
    width = curtain.clientWidth
    height = curtain.clientHeight
    unit = rem()
    render(progress)
  }
  function fallback() {
    renderer = undefined
    canvas.remove()
    lens.remove()
    render(progress)
  }
  curtain.hidden = false
  curtain.style.background = 'transparent'
  if (!renderer) {
    canvas.remove()
    lens.remove()
  }
  canvas.addEventListener('webglcontextlost', fallback)
  window.addEventListener('resize', resize)
  resize()
  return {
    render,
    dispose() {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('webglcontextlost', fallback)
      renderer?.release()
      curtain.replaceChildren()
      curtain.style.removeProperty('background')
      curtain.hidden = true
    }
  }
}
