import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import path from 'path'
import fs from 'fs'

// Helper to parse key=value lines directly from .env file
function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {}
  const content = fs.readFileSync(filePath, 'utf-8')
  const result = {}
  for (const line of content.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIdx = trimmed.indexOf('=')
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim()
      let val = trimmed.slice(eqIdx + 1).trim()
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1)
      }
      result[key] = val
    }
  }
  return result
}

// Custom dev middleware to allow testing Vercel serverless functions in local pnpm dev
function vercelApiDevPlugin() {
  return {
    name: 'vercel-api-dev',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url ? req.url.split('?')[0] : ''
        if (url === '/api/send-contact' || url === '/api/send-consultation') {
          // Strictly load the authoritative .env from the actual application root (flt/)
          const appRoot = import.meta.dirname || process.cwd()
          const envPath = path.resolve(appRoot, '.env')
          const fileEnv = parseEnvFile(envPath)

          for (const key of ['GMAIL_USER', 'GMAIL_APP_PASSWORD', 'MAIL_RECEIVER']) {
            if (fileEnv[key] !== undefined) {
              process.env[key] = fileEnv[key].trim()
            }
          }

          // Clean spaces from App Password if present (e.g. "abcd efgh ijkl mnop" -> "abcdefghijklmnop")
          if (process.env.GMAIL_APP_PASSWORD) {
            process.env.GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, '').replace(/["']/g, '').trim()
          }

          // Safe diagnostics (Never logs actual password)
          console.log(`[API Dev Middleware] Invoking: ${url}`)
          console.log(`[API Dev Middleware] Environment File Path: ${envPath}`)
          console.log(`[API Dev Middleware] Loaded Sender (GMAIL_USER): ${process.env.GMAIL_USER || '(NOT SET)'}`)
          console.log(`[API Dev Middleware] Loaded Receiver (MAIL_RECEIVER): ${process.env.MAIL_RECEIVER || '(NOT SET)'}`)
          console.log(`[API Dev Middleware] Password Present: ${Boolean(process.env.GMAIL_APP_PASSWORD)}`)
          console.log(`[API Dev Middleware] Password Length (whitespace stripped): ${(process.env.GMAIL_APP_PASSWORD || '').length}`)

          let rawBody = ''
          req.on('data', (chunk) => {
            rawBody += chunk
          })
          req.on('end', async () => {
            try {
              req.body = rawBody ? JSON.parse(rawBody) : {}
            } catch {
              req.body = {}
            }

            // Polyfill Vercel response helper methods
            res.status = (code) => {
              res.statusCode = code
              return res
            }
            res.json = (data) => {
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(data))
              return res
            }

            try {
              if (url === '/api/send-contact') {
                const handler = (await import('./api/send-contact.js')).default
                await handler(req, res)
              } else {
                const handler = (await import('./api/send-consultation.js')).default
                await handler(req, res)
              }
            } catch (err) {
              console.error('API Dev error:', err)
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ success: false, error: err.message }))
            }
          })
          return
        }
        next()
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), vercelApiDevPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three')) return 'vendor-three'
            if (id.includes('gsap')) return 'vendor-gsap'
            if (id.includes('lucide-react')) return 'vendor-lucide'
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('react/')) {
              return 'vendor-react'
            }
          }
          return undefined
        },
      },
    },
  },
})
