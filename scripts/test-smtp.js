import nodemailer from 'nodemailer'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const appRoot = path.resolve(__dirname, '..')
const envPath = path.resolve(appRoot, '.env')

console.log('====================================================')
console.log('   FAITHANDLIFETECH SMTP DIAGNOSTIC SUITE')
console.log('====================================================')

if (!fs.existsSync(envPath)) {
  console.error(`[ERROR] Authoritative .env file NOT found at: ${envPath}`)
  process.exit(1)
}

// Parse .env strictly without third-party dependencies
const envContent = fs.readFileSync(envPath, 'utf8')
const env = {}
for (const line of envContent.split('\n')) {
  const trimmed = line.trim()
  if (!trimmed || trimmed.startsWith('#')) continue
  const eqIdx = trimmed.indexOf('=')
  if (eqIdx !== -1) {
    const key = trimmed.slice(0, eqIdx).trim()
    let val = trimmed.slice(eqIdx + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    env[key] = val
  }
}

const gmailUser = (env.GMAIL_USER || '').trim()
const rawPassword = env.GMAIL_APP_PASSWORD || ''
const cleanPassword = rawPassword.replace(/\s+/g, '').replace(/["']/g, '').trim()
const mailReceiver = (env.MAIL_RECEIVER || '').trim()

// Safe Diagnostics (Never exposes the actual password)
console.log(`[Diagnostics] Environment File Path: ${envPath}`)
console.log(`[Diagnostics] Loaded Sender (GMAIL_USER): ${gmailUser || '(NOT SET)'}`)
console.log(`[Diagnostics] Loaded Receiver (MAIL_RECEIVER): ${mailReceiver || '(NOT SET)'}`)
console.log(`[Diagnostics] Password Present: ${cleanPassword.length > 0}`)
console.log(`[Diagnostics] Password Length (whitespace stripped): ${cleanPassword.length}`)
console.log('----------------------------------------------------')

if (!gmailUser) {
  console.error('[FAILED] GMAIL_USER is missing or empty in .env')
  process.exit(1)
}

if (!cleanPassword) {
  console.error('[FAILED] GMAIL_APP_PASSWORD is missing or empty in .env')
  process.exit(1)
}

if (cleanPassword.length !== 16) {
  console.warn(`[WARNING] Google App Passwords are exactly 16 characters. Current length: ${cleanPassword.length}`)
}

console.log('Connecting to Gmail SMTP server (smtp.gmail.com:465 SSL)...')

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: gmailUser,
    pass: cleanPassword,
  },
})

transporter.verify((err, success) => {
  if (err) {
    console.log('----------------------------------------------------')
    console.error('RESULT: SMTP AUTHENTICATION FAILED')
    console.error(`Error Code    : ${err.code || 'UNKNOWN'}`)
    console.error(`Response Code : ${err.responseCode || 'UNKNOWN'}`)
    console.error(`Command       : ${err.command || 'UNKNOWN'}`)
    console.error(`Detailed Msg  : ${err.message}`)
    console.log('----------------------------------------------------')
    console.log('Root Cause Explanation:')
    if (err.code === 'EAUTH' || err.responseCode === 535) {
      console.log('  -> Google SMTP rejected the username and password (535 BadCredentials).')
      console.log(`  -> This means the 16-character App Password does NOT belong to: "${gmailUser}".`)
      console.log('  -> In Gmail / Google Workspace, App Passwords are account-specific.')
      console.log(`  -> You must sign in to "${gmailUser}" directly and generate the App Password there.`)
    } else {
      console.log(`  -> Connection or TLS failure: ${err.message}`)
    }
    console.log('====================================================')
    process.exit(1)
  } else {
    console.log('----------------------------------------------------')
    console.log('RESULT: SMTP AUTHENTICATION SUCCESS')
    console.log(`Successfully authenticated with smtp.gmail.com as: ${gmailUser}`)
    console.log('The SMTP server is ready to accept and send messages.')
    console.log('====================================================')
    process.exit(0)
  }
})
