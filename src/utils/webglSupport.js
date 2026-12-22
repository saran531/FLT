/**
 * Lightweight WebGL capability probe used by the decorative 3D experiences.
 * Software renderers (SwiftShader, llvmpipe, etc.) fall back to the CSS/CSS
 * stage experience so low-power and headless environments stay responsive.
 */
export function getWebGLSupport() {
  if (typeof window === 'undefined') return { supported: false, software: false }
  try {
    const canvas = document.createElement('canvas')
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl')
    if (!gl) return { supported: false, software: false }

    let renderer = ''
    try {
      const debugInfo = gl.getExtension('WEBGL_debug_renderer_info')
      renderer = String(
        (debugInfo && gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)) ||
          gl.getParameter(gl.RENDERER) ||
          '',
      )
    } catch {
      renderer = ''
    }

    const lose = gl.getExtension('WEBGL_lose_context')
    if (lose) lose.loseContext()

    const software = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer)
    return { supported: true, software }
  } catch {
    return { supported: false, software: false }
  }
}
