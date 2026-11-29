import nodemailer from 'nodemailer'

/**
 * Helper to escape HTML characters and prevent injection
 */
function escapeHtml(str) {
  if (typeof str !== 'string') return ''
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export default async function handler(req, res) {
  // Set security and CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  )

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method Not Allowed. Only POST requests are supported.',
    })
  }

  try {
    let body = req.body
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body)
      } catch {
        return res.status(400).json({ success: false, error: 'Invalid JSON request payload.' })
      }
    }

    if (!body || typeof body !== 'object') {
      return res.status(400).json({ success: false, error: 'Request body is required.' })
    }

    const {
      fullName,
      businessName,
      designation,
      email,
      phone,
      businessType,
      industry,
      serviceCategory,
      currentChallenge,
      goalsOutcomes,
      preferredDate,
      preferredContactMethod,
      additionalInfo,
      privacyConsent,
      hp_field, // Honeypot field for bot spam prevention
    } = body

    // 1. Honeypot check: If the hidden honeypot field is filled, silently ignore
    if (hp_field) {
      return res.status(200).json({
        success: true,
        message: 'Your consultation request has been received.',
      })
    }

    // 2. Server-side required field validation
    // Full Name: Alphabetic characters only (including Unicode letters and marks), spaces, hyphens, and apostrophes (min 2 chars)
    const nameRegex = /^[\p{L}\p{M}]+(?:[ '\-][\p{L}\p{M}]+)*$/u
    if (
      !fullName ||
      typeof fullName !== 'string' ||
      fullName.trim().length < 2 ||
      !nameRegex.test(fullName.trim())
    ) {
      return res.status(400).json({
        success: false,
        error:
          'Please enter a valid full name containing alphabetic letters only (spaces, hyphens, and apostrophes allowed, minimum 2 characters).',
      })
    }

    if (!businessName || typeof businessName !== 'string' || !businessName.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Please enter your business or organisation name.',
      })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid business email address.',
      })
    }

    // Phone Number validation: exactly 10 digits for India (+91), or 7-15 digits internationally
    const cleanPhone = typeof phone === 'string' ? phone.trim() : ''
    let isPhoneValid = false
    if (cleanPhone.startsWith('+91')) {
      const digits = cleanPhone.slice(3).replace(/\D/g, '')
      isPhoneValid = digits.length === 10
    } else {
      const digits = cleanPhone.replace(/\D/g, '')
      isPhoneValid = digits.length >= 7 && digits.length <= 15
    }

    if (!isPhoneValid) {
      return res.status(400).json({
        success: false,
        error:
          'Please enter a valid contact number. For India (+91), exactly 10 digits are required.',
      })
    }

    if (!businessType || typeof businessType !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Please select a business type.',
      })
    }

    if (!industry || typeof industry !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Please select your industry sector.',
      })
    }

    if (!serviceCategory || typeof serviceCategory !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Please select a primary service category.',
      })
    }

    if (
      !currentChallenge ||
      typeof currentChallenge !== 'string' ||
      currentChallenge.trim().length < 10
    ) {
      return res.status(400).json({
        success: false,
        error: 'Please provide at least 10 characters describing your operational bottleneck.',
      })
    }

    if (currentChallenge.trim().length > 250) {
      return res.status(400).json({
        success: false,
        error: 'Current business challenge description must not exceed 250 characters.',
      })
    }

    if (!goalsOutcomes || typeof goalsOutcomes !== 'string' || goalsOutcomes.trim().length < 10) {
      return res.status(400).json({
        success: false,
        error: 'Please provide at least 10 characters outlining desired outcomes.',
      })
    }

    if (goalsOutcomes.trim().length > 250) {
      return res.status(400).json({
        success: false,
        error: 'Goals and desired outcomes description must not exceed 250 characters.',
      })
    }

    if (
      additionalInfo &&
      typeof additionalInfo === 'string' &&
      additionalInfo.trim().length > 250
    ) {
      return res.status(400).json({
        success: false,
        error: 'Additional information must not exceed 250 characters.',
      })
    }

    if (!preferredDate || typeof preferredDate !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Please select a preferred consultation date.',
      })
    }

    if (!privacyConsent) {
      return res.status(400).json({
        success: false,
        error: 'You must agree to the Privacy Policy to proceed.',
      })
    }

    // 3. Read server environment variables dynamically
    const gmailUser = (process.env.GMAIL_USER || '').trim()
    const rawAppPassword = process.env.GMAIL_APP_PASSWORD || ''
    const gmailAppPassword = rawAppPassword.replace(/\s+/g, '').replace(/["']/g, '').trim()
    const mailReceiver = (process.env.MAIL_RECEIVER || '').trim()

    if (!gmailUser) {
      return res.status(503).json({
        success: false,
        error:
          'Consultation delivery system is pending configuration. GMAIL_USER is not set in environment variables.',
      })
    }

    if (!gmailAppPassword) {
      return res.status(503).json({
        success: false,
        error:
          'Consultation delivery system is pending credentials. GMAIL_APP_PASSWORD is not set in environment variables.',
      })
    }

    if (!mailReceiver) {
      return res.status(503).json({
        success: false,
        error:
          'Consultation delivery system is pending configuration. MAIL_RECEIVER is not set in environment variables.',
      })
    }

    // 4. Create Nodemailer SMTP transporter
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    })

    // Verify SMTP connection and authentication before sending
    await transporter.verify()

    const now = new Date()
    const formattedDate = now.toLocaleString('en-US', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'long',
    })
    const isoDate = now.toISOString()

    // 5. Build professional HTML consultation email template
    const safeName = escapeHtml(fullName.trim())
    const safeOrg = escapeHtml(businessName.trim())
    const safeDesig = escapeHtml((designation || 'Not specified').trim())
    const safeEmail = escapeHtml(email.trim())
    const safePhone = escapeHtml(phone.trim())
    const safeType = escapeHtml(businessType.trim())
    const safeIndustry = escapeHtml(industry.trim())
    const safeCategory = escapeHtml(serviceCategory.trim())
    const safeDate = escapeHtml(preferredDate.trim())
    const safeMethod = escapeHtml((preferredContactMethod || 'Email').trim())
    const safeChallenge = escapeHtml(currentChallenge.trim()).replace(/\n/g, '<br/>')
    const safeGoals = escapeHtml(goalsOutcomes.trim()).replace(/\n/g, '<br/>')
    const safeExtra = escapeHtml((additionalInfo || 'None provided').trim()).replace(/\n/g, '<br/>')

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>New Business Consultation Request</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F8F5F0; margin: 0; padding: 24px; color: #222222; }
    .email-container { max-width: 680px; margin: 0 auto; background: #FFFFFF; border-radius: 12px; overflow: hidden; border: 1px solid #EFE5D5; box-shadow: 0 4px 16px rgba(0,0,0,0.06); }
    .header { background: #151515; padding: 28px 32px; border-bottom: 3px solid #FF8C00; }
    .brand-title { color: #FFFFFF; font-size: 22px; font-weight: 800; margin: 0; letter-spacing: -0.02em; }
    .brand-title span { color: #FFC107; }
    .header-badge { display: inline-block; background: rgba(255, 140, 0, 0.25); color: #FFC107; border: 1px solid rgba(255, 140, 0, 0.45); font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; padding: 4px 10px; border-radius: 9999px; margin-top: 8px; }
    .content { padding: 32px; }
    .heading { font-size: 20px; font-weight: 800; color: #151515; margin: 0 0 8px 0; }
    .subtext { font-size: 14px; color: #666666; margin: 0 0 24px 0; line-height: 1.5; }
    .section-title { font-size: 13px; font-weight: 750; color: #FF6B00; text-transform: uppercase; letter-spacing: 0.06em; margin: 24px 0 10px 0; padding-bottom: 6px; border-bottom: 1px solid #F0E8DC; }
    .field-table { width: 100%; border-collapse: collapse; margin-bottom: 16px; }
    .field-table td { padding: 9px 12px; font-size: 14px; border-bottom: 1px solid #F8F4EE; vertical-align: top; }
    .field-table tr:nth-child(even) { background-color: #FAF8F4; }
    .field-label { width: 40%; font-weight: 700; color: #8C4700; }
    .field-value { width: 60%; color: #222222; }
    .card-block { background: #FFFDF8; border: 1px solid #EFE5D5; border-left: 4px solid #FF8C00; padding: 14px 18px; border-radius: 6px; font-size: 14px; line-height: 1.6; color: #333333; margin: 8px 0 16px 0; }
    .footer { background: #FAF8F4; padding: 20px 32px; text-align: center; font-size: 12px; color: #888888; border-top: 1px solid #EFE5D5; }
    .footer a { color: #FF6B00; text-decoration: none; }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <h1 class="brand-title">Faithandlife<span>tech</span></h1>
      <span class="header-badge">Consultation Request</span>
    </div>

    <div class="content">
      <h2 class="heading">New Business Consultation Request</h2>
      <p class="subtext">A client has submitted an advisory consultation brief via the <strong>Faithandlifetech Request Consultation Page</strong>.</p>

      <div class="section-title">01. Stakeholder &amp; Business Profile</div>
      <table class="field-table">
        <tr>
          <td class="field-label">Form Type:</td>
          <td class="field-value">Request a Consultation</td>
        </tr>
        <tr>
          <td class="field-label">Submission Date &amp; Time:</td>
          <td class="field-value">${formattedDate} (IST)<br><small style="color:#888;">${isoDate}</small></td>
        </tr>
        <tr>
          <td class="field-label">Full Name:</td>
          <td class="field-value"><strong>${safeName}</strong></td>
        </tr>
        <tr>
          <td class="field-label">Organisation / Business:</td>
          <td class="field-value"><strong>${safeOrg}</strong></td>
        </tr>
        <tr>
          <td class="field-label">Designation / Role:</td>
          <td class="field-value">${safeDesig}</td>
        </tr>
        <tr>
          <td class="field-label">Business Email:</td>
          <td class="field-value"><a href="mailto:${safeEmail}" style="color:#FF6B00; font-weight:600;">${safeEmail}</a></td>
        </tr>
        <tr>
          <td class="field-label">Contact Number:</td>
          <td class="field-value"><a href="tel:${safePhone}" style="color:#222; text-decoration:none;">${safePhone}</a></td>
        </tr>
        <tr>
          <td class="field-label">Business Type:</td>
          <td class="field-value">${safeType}</td>
        </tr>
        <tr>
          <td class="field-label">Industry Sector:</td>
          <td class="field-value">${safeIndustry}</td>
        </tr>
      </table>

      <div class="section-title">02. Advisory Scope &amp; Schedule</div>
      <table class="field-table">
        <tr>
          <td class="field-label">Service Category:</td>
          <td class="field-value"><strong>${safeCategory}</strong></td>
        </tr>
        <tr>
          <td class="field-label">Preferred Consultation Date:</td>
          <td class="field-value" style="color:#D84315; font-weight:700;">📅 ${safeDate}</td>
        </tr>
        <tr>
          <td class="field-label">Preferred Contact Method:</td>
          <td class="field-value">${safeMethod}</td>
        </tr>
        <tr>
          <td class="field-label">Privacy Consent:</td>
          <td class="field-value" style="color:#2E7D32; font-weight:600;">✓ Confirmed</td>
        </tr>
      </table>

      <div class="section-title">03. Current Operational Bottleneck / Challenge</div>
      <div class="card-block">
        ${safeChallenge}
      </div>

      <div class="section-title">04. Goals &amp; Desired Business Outcomes</div>
      <div class="card-block">
        ${safeGoals}
      </div>

      <div class="section-title">05. Additional Context / Notes</div>
      <div class="card-block">
        ${safeExtra}
      </div>
    </div>

    <div class="footer">
      <p style="margin: 0 0 6px 0;">This consultation brief was submitted to the official <strong>Faithandlifetech Advisory Desk</strong>.</p>
      <p style="margin: 0;">Reply directly to this email to coordinate with <strong>${safeName}</strong> (${safeEmail}).</p>
    </div>
  </div>
</body>
</html>
`

    const textContent = `
New Consultation Request – Faithandlifetech
=====================================================

Form Type: Request a Consultation
Submission Date: ${formattedDate} (${isoDate})

STAKEHOLDER INFORMATION:
• Full Name: ${fullName.trim()}
• Organisation: ${businessName.trim()}
• Designation: ${designation ? designation.trim() : 'Not specified'}
• Business Email: ${email.trim()}
• Contact Number: ${phone.trim()}
• Business Type: ${businessType.trim()}
• Industry Sector: ${industry.trim()}

CONSULTATION SCOPE:
• Service Category: ${serviceCategory.trim()}
• Preferred Consultation Date: ${preferredDate.trim()} (Subject to schedule)
• Preferred Contact Method: ${preferredContactMethod || 'Email'}
• Privacy Consent: Confirmed

CURRENT BUSINESS CHALLENGE:
${currentChallenge.trim()}

GOALS & DESIRED OUTCOMES:
${goalsOutcomes.trim()}

ADDITIONAL INFORMATION:
${additionalInfo ? additionalInfo.trim() : 'None provided'}

=====================================================
Direct reply to this email reaches: ${email.trim()}
`

    // 6. Send email via Nodemailer
    const mailOptions = {
      from: `"Faithandlifetech" <${gmailUser}>`,
      to: mailReceiver,
      replyTo: email.trim(),
      subject: 'New Consultation Request – Faithandlifetech',
      text: textContent,
      html: htmlContent,
    }

    const info = await transporter.sendMail(mailOptions)

    // Capture and safely log SMTP delivery diagnostics
    const diagnostics = {
      messageId: info.messageId || null,
      accepted: Array.isArray(info.accepted) ? info.accepted : [],
      rejected: Array.isArray(info.rejected) ? info.rejected : [],
      pending: Array.isArray(info.pending) ? info.pending : [],
      response: info.response || null,
      envelope: info.envelope || null,
    }

    console.log('[SMTP Delivery Diagnostics - Consultation Form]:', JSON.stringify({
      timestamp: new Date().toISOString(),
      smtpServer: 'smtp.gmail.com:465',
      sender: gmailUser,
      receiver: mailReceiver,
      messageId: diagnostics.messageId,
      acceptedRecipients: diagnostics.accepted,
      rejectedRecipients: diagnostics.rejected,
      smtpResponse: diagnostics.response,
      envelope: diagnostics.envelope,
    }, null, 2))

    // If the recipient was rejected by the SMTP server during transmission
    if (
      diagnostics.rejected.includes(mailReceiver) ||
      (diagnostics.accepted.length === 0 && diagnostics.rejected.length > 0)
    ) {
      console.error('[SMTP Delivery Error]: Recipient was rejected by the SMTP server:', diagnostics.rejected)
      return res.status(502).json({
        success: false,
        error: `The mail server rejected recipient ${mailReceiver}. Please verify that the recipient address exists and can accept mail.`,
        diagnostics,
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Email accepted by the sending mail server. Final recipient delivery has not been confirmed.',
      diagnostics: {
        messageId: diagnostics.messageId,
        accepted: diagnostics.accepted,
        rejected: diagnostics.rejected,
        response: diagnostics.response,
        envelope: diagnostics.envelope,
      },
    })
  } catch (err) {
    console.error('Error processing consultation request submission:', {
      name: err.name,
      code: err.code,
      command: err.command,
      responseCode: err.responseCode,
      response: err.response,
      message: err.message,
    })

    let clientMsg =
      'Failed to send consultation request email. Please try again later or reach us directly.'
    if (err.code === 'EAUTH' || err.responseCode === 535) {
      clientMsg =
        'Authentication with Gmail SMTP failed. Please verify that the GMAIL_APP_PASSWORD is valid.'
    } else if (err.responseCode && err.responseCode >= 500) {
      clientMsg = `SMTP server rejected the message (Code ${err.responseCode}): ${err.response || err.message}`
    }

    return res.status(500).json({
      success: false,
      error: clientMsg,
      smtpErrorCode: err.code || null,
      smtpResponseCode: err.responseCode || null,
    })
  }
}
