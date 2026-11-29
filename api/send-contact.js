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
      email,
      phone,
      enquiryType,
      serviceInterested,
      requirementDescription,
      preferredContactMethod,
      privacyConsent,
      hp_field, // Honeypot field for bot spam prevention
    } = body

    // 1. Honeypot check: If the hidden honeypot field is filled, silently ignore
    if (hp_field) {
      return res.status(200).json({
        success: true,
        message: 'Your enquiry has been received.',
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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || typeof email !== 'string' || !emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address.',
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
          'Please enter a valid phone number. For India (+91), exactly 10 digits are required.',
      })
    }

    if (!enquiryType || typeof enquiryType !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Please select a type of enquiry.',
      })
    }

    if (!serviceInterested || typeof serviceInterested !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Please select a service interested in.',
      })
    }

    if (
      !requirementDescription ||
      typeof requirementDescription !== 'string' ||
      requirementDescription.trim().length < 10
    ) {
      return res.status(400).json({
        success: false,
        error: 'Please provide at least 10 characters describing your requirement.',
      })
    }

    if (requirementDescription.trim().length > 250) {
      return res.status(400).json({
        success: false,
        error: 'Requirement description must not exceed 250 characters.',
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
          'Email delivery system is pending configuration. GMAIL_USER is not set in environment variables.',
      })
    }

    if (!gmailAppPassword) {
      return res.status(503).json({
        success: false,
        error:
          'Email delivery system is pending credentials. GMAIL_APP_PASSWORD is not set in environment variables.',
      })
    }

    if (!mailReceiver) {
      return res.status(503).json({
        success: false,
        error:
          'Email delivery system is pending configuration. MAIL_RECEIVER is not set in environment variables.',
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

    // 5. Build professional HTML email template
    const safeName = escapeHtml(fullName.trim())
    const safeOrg = escapeHtml((businessName || 'Not specified').trim())
    const safeEmail = escapeHtml(email.trim())
    const safePhone = escapeHtml(phone.trim())
    const safeEnquiry = escapeHtml(enquiryType.trim())
    const safeService = escapeHtml(serviceInterested.trim())
    const safeMethod = escapeHtml((preferredContactMethod || 'Email').trim())
    const safeReq = escapeHtml(requirementDescription.trim()).replace(/\n/g, '<br/>')

    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>New Contact Form Enquiry</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F8F5F0; margin: 0; padding: 24px; color: #222222; }
    .email-container { max-width: 640px; margin: 0 auto; background: #FFFFFF; border-radius: 12px; overflow: hidden; border: 1px solid #EFE5D5; box-shadow: 0 4px 16px rgba(0,0,0,0.06); }
    .header { background: #151515; padding: 28px 32px; border-bottom: 3px solid #FF6B00; }
    .brand-title { color: #FFFFFF; font-size: 22px; font-weight: 800; margin: 0; letter-spacing: -0.02em; }
    .brand-title span { color: #FFC107; }
    .header-badge { display: inline-block; background: rgba(255, 107, 0, 0.2); color: #FFC107; border: 1px solid rgba(255, 107, 0, 0.4); font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; padding: 4px 10px; border-radius: 9999px; margin-top: 8px; }
    .content { padding: 32px; }
    .heading { font-size: 20px; font-weight: 800; color: #151515; margin: 0 0 8px 0; }
    .subtext { font-size: 14px; color: #666666; margin: 0 0 24px 0; line-height: 1.5; }
    .section-title { font-size: 13px; font-weight: 750; color: #FF6B00; text-transform: uppercase; letter-spacing: 0.06em; margin: 20px 0 10px 0; padding-bottom: 6px; border-bottom: 1px solid #F0E8DC; }
    .field-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    .field-table td { padding: 9px 12px; font-size: 14px; border-bottom: 1px solid #F8F4EE; vertical-align: top; }
    .field-table tr:nth-child(even) { background-color: #FAF8F4; }
    .field-label { width: 38%; font-weight: 700; color: #8C4700; }
    .field-value { width: 62%; color: #222222; }
    .message-box { background: #FFFDF8; border: 1px solid #EFE5D5; border-left: 4px solid #FF6B00; padding: 16px; border-radius: 6px; font-size: 14px; line-height: 1.6; color: #333333; margin: 10px 0 24px 0; }
    .footer { background: #FAF8F4; padding: 20px 32px; text-align: center; font-size: 12px; color: #888888; border-top: 1px solid #EFE5D5; }
    .footer a { color: #FF6B00; text-decoration: none; }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <h1 class="brand-title">Faithandlife<span>tech</span></h1>
      <span class="header-badge">Contact Form Enquiry</span>
    </div>

    <div class="content">
      <h2 class="heading">New Contact Form Enquiry</h2>
      <p class="subtext">A new general enquiry brief has been submitted via the <strong>Faithandlifetech Contact Page</strong>.</p>

      <div class="section-title">Submission Details</div>
      <table class="field-table">
        <tr>
          <td class="field-label">Form Type:</td>
          <td class="field-value">Contact Form</td>
        </tr>
        <tr>
          <td class="field-label">Submission Time:</td>
          <td class="field-value">${formattedDate} (IST)<br><small style="color:#888;">${isoDate}</small></td>
        </tr>
        <tr>
          <td class="field-label">Sender Full Name:</td>
          <td class="field-value"><strong>${safeName}</strong></td>
        </tr>
        <tr>
          <td class="field-label">Organisation / Business:</td>
          <td class="field-value">${safeOrg}</td>
        </tr>
        <tr>
          <td class="field-label">Email Address:</td>
          <td class="field-value"><a href="mailto:${safeEmail}" style="color:#FF6B00; font-weight:600;">${safeEmail}</a></td>
        </tr>
        <tr>
          <td class="field-label">Contact Number:</td>
          <td class="field-value"><a href="tel:${safePhone}" style="color:#222; text-decoration:none;">${safePhone}</a></td>
        </tr>
        <tr>
          <td class="field-label">Type of Enquiry:</td>
          <td class="field-value"><strong>${safeEnquiry}</strong></td>
        </tr>
        <tr>
          <td class="field-label">Service Interested In:</td>
          <td class="field-value">${safeService}</td>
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

      <div class="section-title">Enquiry / Requirement Details</div>
      <div class="message-box">
        ${safeReq}
      </div>
    </div>

    <div class="footer">
      <p style="margin: 0 0 6px 0;">This email was sent from the official <strong>Faithandlifetech</strong> web platform.</p>
      <p style="margin: 0;">You can directly reply to this email to contact <strong>${safeName}</strong> (${safeEmail}).</p>
    </div>
  </div>
</body>
</html>
`

    const textContent = `
New Contact Form Submission – Faithandlifetech
=====================================================

Form Type: Contact Form
Submission Date: ${formattedDate} (${isoDate})

SENDER INFORMATION:
• Full Name: ${fullName.trim()}
• Organisation: ${businessName ? businessName.trim() : 'Not specified'}
• Email: ${email.trim()}
• Phone: ${phone.trim()}
• Preferred Contact Method: ${preferredContactMethod || 'Email'}

ENQUIRY DETAILS:
• Type of Enquiry: ${enquiryType.trim()}
• Service Interested In: ${serviceInterested.trim()}
• Privacy Consent: Confirmed

REQUIREMENT DETAILS:
${requirementDescription.trim()}

=====================================================
Direct reply to this email reaches: ${email.trim()}
`

    // 6. Send email via Nodemailer
    const mailOptions = {
      from: `"Faithandlifetech" <${gmailUser}>`,
      to: mailReceiver,
      replyTo: email.trim(),
      subject: 'New Contact Form Submission – Faithandlifetech',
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

    console.log('[SMTP Delivery Diagnostics - Contact Form]:', JSON.stringify({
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
    console.error('Error processing contact form submission:', {
      name: err.name,
      code: err.code,
      command: err.command,
      responseCode: err.responseCode,
      response: err.response,
      message: err.message,
    })

    let clientMsg = 'Failed to send enquiry email. Please try again later or reach us directly.'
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
