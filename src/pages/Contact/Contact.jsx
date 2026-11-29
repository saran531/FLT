import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Mail,
  Phone,
  Globe,
  MapPin,
  Send,
  MessageSquare,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Shield,
  ExternalLink,
  MessageCircle,
  Loader2,
} from 'lucide-react'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import DigitalBlueprintGrid from '../../components/effects/DigitalBlueprintGrid'
import TiltCard from '../../components/effects/TiltCard'
import ScrollReveal from '../../components/effects/ScrollReveal'
import CinematicDivider from '../../components/effects/CinematicDivider'
import { COMPANY_OFFICES } from '../../data/companyInfo'
import { WHATSAPP_URL } from '../../data/navigation'
import OfficesMap from '../../components/contact/OfficesMap'
import CountryPhoneInput from '../../components/common/CountryPhoneInput'

// Filter Full Name: block all numbers, symbols, and emojis immediately
function filterFullName(value) {
  if (typeof value !== 'string') return ''
  return value.replace(/[^\p{L}\p{M}\s'\-]/gu, '')
}

// Intercept disallowed keys on Full Name input (numbers, symbols, emojis)
function handleNameKeyDown(e) {
  if (
    [
      'Backspace',
      'Tab',
      'Enter',
      'Escape',
      'Delete',
      'ArrowLeft',
      'ArrowRight',
      'ArrowUp',
      'ArrowDown',
      'Home',
      'End',
    ].includes(e.key)
  ) {
    return
  }
  if (e.ctrlKey || e.metaKey) {
    return
  }
  if (/^[0-9]$/.test(e.key)) {
    e.preventDefault()
    return
  }
  if (e.key.length === 1 && !/^[\p{L}\p{M}\s'\-]$/u.test(e.key)) {
    e.preventDefault()
  }
}

// Validate Full Name: Alphabetic characters only, spaces, hyphens, apostrophes (min 2 characters)
function validateFullName(name) {
  if (!name || !name.trim()) {
    return 'Please enter your full name.'
  }
  const trimmed = name.trim()
  if (trimmed.length < 2) {
    return 'Name must be at least 2 characters.'
  }
  const alphabetRegex = /^[\p{L}\p{M}]+(?:[ '\-][\p{L}\p{M}]+)*$/u
  if (!alphabetRegex.test(trimmed)) {
    return 'Name can only contain alphabetic letters, spaces, hyphens, and apostrophes.'
  }
  return null
}

// Validate Phone Number: Handles country code and exact 10 digits for India (+91)
function validatePhone(phone) {
  if (!phone || !phone.trim()) {
    return 'Please enter your phone number.'
  }
  const trimmed = phone.trim()
  if (trimmed.startsWith('+91')) {
    const digits = trimmed.slice(3).replace(/\D/g, '')
    if (digits.length !== 10) {
      return 'Phone number must be exactly 10 digits for India (+91).'
    }
  } else {
    const digits = trimmed.replace(/\D/g, '')
    if (digits.length < 7 || digits.length > 15) {
      return 'Please enter a valid international phone number (7 to 15 digits).'
    }
  }
  return null
}

function Contact() {
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    enquiryType: '',
    serviceInterested: '',
    requirementDescription: '',
    preferredContactMethod: 'Email',
    privacyConsent: false,
    hp_field: '',
  })

  // Validation & Submission States
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formNotice, setFormNotice] = useState(null)

  // Handle field change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    let finalValue = type === 'checkbox' ? checked : value

    // Filter invalid characters immediately while typing or pasting full name
    if (name === 'fullName' && typeof finalValue === 'string') {
      finalValue = filterFullName(finalValue)
    }

    // Enforce 250 characters limit on requirementDescription
    if (name === 'requirementDescription' && typeof finalValue === 'string' && finalValue.length > 250) {
      finalValue = finalValue.slice(0, 250)
    }

    setFormData((prev) => ({
      ...prev,
      [name]: finalValue,
    }))

    // Clear error on change if touched
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }))
    }
  }

  // Handle blur for immediate feedback
  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    validateField(name, formData[name])
  }

  // Single field validation
  const validateField = (fieldName, value) => {
    let error = null

    if (fieldName === 'fullName') {
      error = validateFullName(value)
    }

    if (fieldName === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!value || !value.trim()) {
        error = 'Please enter your email address.'
      } else if (!emailRegex.test(value.trim())) {
        error = 'Please enter a valid email address (e.g. name@company.com).'
      }
    }

    if (fieldName === 'phone') {
      error = validatePhone(value)
    }

    if (fieldName === 'enquiryType') {
      if (!value) {
        error = 'Please select a type of enquiry.'
      }
    }

    if (fieldName === 'serviceInterested') {
      if (!value) {
        error = 'Please select a service.'
      }
    }

    if (fieldName === 'requirementDescription') {
      if (!value || !value.trim()) {
        error = 'Please describe your requirement.'
      } else if (value.trim().length < 10) {
        error = 'Please provide at least 10 characters describing your requirement.'
      } else if (value.length > 250) {
        error = 'Requirement description must not exceed 250 characters.'
      }
    }

    if (fieldName === 'privacyConsent') {
      if (!value) {
        error = 'You must agree to the Privacy Policy to proceed.'
      }
    }

    setErrors((prev) => ({
      ...prev,
      [fieldName]: error,
    }))

    return !error
  }

  // Full form validation
  const validateAll = () => {
    const newErrors = {}
    let isValid = true

    const nameErr = validateFullName(formData.fullName)
    if (nameErr) {
      newErrors.fullName = nameErr
      isValid = false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email || !formData.email.trim()) {
      newErrors.email = 'Please enter your email address.'
      isValid = false
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.'
      isValid = false
    }

    const phoneErr = validatePhone(formData.phone)
    if (phoneErr) {
      newErrors.phone = phoneErr
      isValid = false
    }

    if (!formData.enquiryType) {
      newErrors.enquiryType = 'Please select a type of enquiry.'
      isValid = false
    }

    if (!formData.serviceInterested) {
      newErrors.serviceInterested = 'Please select a service.'
      isValid = false
    }

    if (!formData.requirementDescription || !formData.requirementDescription.trim()) {
      newErrors.requirementDescription = 'Please describe your requirement.'
      isValid = false
    } else if (formData.requirementDescription.trim().length < 10) {
      newErrors.requirementDescription = 'Please provide at least 10 characters.'
      isValid = false
    } else if (formData.requirementDescription.length > 250) {
      newErrors.requirementDescription = 'Requirement description must not exceed 250 characters.'
      isValid = false
    }

    if (!formData.privacyConsent) {
      newErrors.privacyConsent = 'You must agree to the Privacy Policy to proceed.'
      isValid = false
    }

    setErrors(newErrors)
    setTouched({
      fullName: true,
      businessName: true,
      email: true,
      phone: true,
      enquiryType: true,
      serviceInterested: true,
      requirementDescription: true,
      preferredContactMethod: true,
      privacyConsent: true,
    })

    return isValid
  }

  // Handle Form Submission via Vercel Serverless Function (/api/send-contact)
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isSubmitting) return

    if (!validateAll()) {
      // Focus on first error element if possible
      const firstErrorKey = Object.keys(errors)[0]
      if (firstErrorKey) {
        const element = document.getElementById(firstErrorKey)
        if (element) {
          element.focus()
        }
      }
      return
    }

    setIsSubmitting(true)
    setFormNotice(null)

    try {
      const response = await fetch('/api/send-contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setFormNotice({
          type: 'success',
          title: 'Enquiry Transmitted to Mail Server',
          message:
            data.message ||
            'Email accepted by the sending mail server. Final recipient delivery has not been confirmed.',
        })

        // Clear the form only after successful delivery confirmation
        setFormData({
          fullName: '',
          businessName: '',
          email: '',
          phone: '',
          enquiryType: '',
          serviceInterested: '',
          requirementDescription: '',
          preferredContactMethod: 'Email',
          privacyConsent: false,
          hp_field: '',
        })
        setTouched({})
        setErrors({})
      } else {
        // Display meaningful error while preserving user's entered data
        const mailSubject = encodeURIComponent(`[Enquiry: ${formData.enquiryType}] - ${formData.fullName}`)
        const mailBody = encodeURIComponent(
          `Dear Faithandlifetech Team,\n\nI would like to submit an enquiry with the following details:\n\n` +
            `• Full Name: ${formData.fullName}\n` +
            `• Organisation: ${formData.businessName || 'N/A'}\n` +
            `• Email: ${formData.email}\n` +
            `• Phone: ${formData.phone}\n` +
            `• Type of Enquiry: ${formData.enquiryType}\n` +
            `• Service Interested In: ${formData.serviceInterested}\n` +
            `• Preferred Contact Method: ${formData.preferredContactMethod}\n\n` +
            `Requirement Details:\n${formData.requirementDescription}\n\n` +
            `I have consented to the Faithandlifetech Privacy Policy.`
        )

        setFormNotice({
          type: 'error',
          title: 'Delivery Status Notice',
          message:
            data.error ||
            'Unable to transmit your enquiry through the email gateway at this time. Your entered information has been safely preserved. You can retry or send your enquiry directly via email client.',
          mailSubject,
          mailBody,
        })
      }
    } catch (err) {
      console.error('Contact form submission error:', err)
      const mailSubject = encodeURIComponent(`[Enquiry: ${formData.enquiryType}] - ${formData.fullName}`)
      const mailBody = encodeURIComponent(
        `Dear Faithandlifetech Team,\n\nI would like to submit an enquiry with the following details:\n\n` +
          `• Full Name: ${formData.fullName}\n` +
          `• Organisation: ${formData.businessName || 'N/A'}\n` +
          `• Email: ${formData.email}\n` +
          `• Phone: ${formData.phone}\n` +
          `• Type of Enquiry: ${formData.enquiryType}\n` +
          `• Service Interested In: ${formData.serviceInterested}\n` +
          `• Preferred Contact Method: ${formData.preferredContactMethod}\n\n` +
          `Requirement Details:\n${formData.requirementDescription}`
      )

      setFormNotice({
        type: 'error',
        title: 'Connection Issue',
        message:
          'A network error occurred while attempting to send your enquiry. Your entered information has been preserved. Please check your connection and retry, or use the direct email link below.',
        mailSubject,
        mailBody,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flt-contact-page">
      {/* Embedded Component Styles strictly scoped to Contact page */}
      <style>{`
        /* ==========================================================================
           Faithandlifetech - Contact Page Stylesheet
           Theme: Orange (#FF6B00) + Golden Yellow (#FFC107) + Dark (#151515)
           ========================================================================== */

        .flt-contact-page {
          display: flex;
          flex-direction: column;
          width: 100%;
          overflow-x: hidden;
          background-color: var(--color-light-bg, #FFFDF8);
          color: var(--color-primary-text, #222222);
          font-family: var(--font-sans, inherit);
        }

        /* Centered Maximum-Width Container Matching Resources Page */
        .flt-contact-container {
          width: 100%;
          max-width: 1200px;
          margin-inline: auto;
          padding-inline: 44px;
        }

        @media (max-width: 992px) {
          .flt-contact-container {
            padding-inline: 30px;
          }
        }

        @media (max-width: 640px) {
          .flt-contact-container {
            padding-inline: 18px;
          }
        }

        /* Typography & Brand Gradients */
        .flt-contact-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 9999px;
          background-color: #FFF3C4;
          border: 1px solid rgba(255, 193, 7, 0.6);
          color: #8C4700;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          width: fit-content;
        }

        .flt-contact-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 60%, #FFC107 100%);
          box-shadow: 0 0 8px rgba(255, 107, 0, 0.6);
        }

        .flt-contact-highlight-orange {
          color: #FF6B00;
          font-weight: 700;
        }

        .flt-contact-highlight-yellow {
          color: #D69E00;
          font-weight: 700;
        }

        .flt-contact-gradient-text {
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FFC107 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline;
        }

        /* ==========================================================================
           SECTION 01 – CONTACT HERO
           ========================================================================== */
        .flt-contact-hero {
          position: relative;
          padding-block: clamp(60px, 8vw, 100px);
          background: radial-gradient(circle at 88% 18%, rgba(255, 193, 7, 0.16) 0%, transparent 50%),
                      radial-gradient(circle at 12% 75%, rgba(255, 107, 0, 0.1) 0%, transparent 45%),
                      #FFFDF8;
          border-bottom: 1px solid #EFE5D5;
          overflow: hidden;
        }

        .flt-contact-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.95fr;
          align-items: center;
          gap: clamp(36px, 5vw, 68px);
        }

        @media (max-width: 960px) {
          .flt-contact-hero-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .flt-contact-hero-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .flt-contact-hero-headline {
          font-size: clamp(2.35rem, 4.2vw, 3.75rem);
          font-weight: 850;
          line-height: 1.16;
          letter-spacing: -0.035em;
          color: #222222;
        }

        .flt-contact-hero-lead {
          font-size: clamp(1.12rem, 1.35vw, 1.25rem);
          font-weight: 700;
          color: #222222;
          line-height: 1.6;
        }

        .flt-contact-hero-body {
          font-size: clamp(1rem, 1.2vw, 1.12rem);
          color: #555555;
          line-height: 1.78;
        }

        .flt-contact-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 10px;
        }

        .flt-contact-btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 28px;
          border-radius: 8px;
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 60%, #FFC107 100%);
          color: #FFFFFF;
          font-size: 0.98rem;
          font-weight: 700;
          border: none;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(255, 107, 0, 0.28);
          transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
          text-decoration: none;
          white-space: nowrap;
        }

        .flt-contact-btn-primary:hover {
          transform: translateY(-2px);
          filter: brightness(1.05);
          box-shadow: 0 10px 24px rgba(255, 107, 0, 0.38);
          color: #FFFFFF;
        }

        .flt-contact-btn-secondary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 13px 24px;
          border-radius: 8px;
          background: #FFFFFF;
          color: #222222;
          font-size: 0.96rem;
          font-weight: 700;
          border: 1.5px solid #E4D2B4;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(21, 21, 21, 0.05);
          transition: all 0.2s ease;
          text-decoration: none;
          white-space: nowrap;
        }

        .flt-contact-btn-secondary:hover {
          background-color: #FFF9EC;
          border-color: #FF6B00;
          color: #FF6B00;
          transform: translateY(-2px);
        }

        /* Hero Modern Interactive Visual Card */
        .flt-contact-hero-visual-card {
          position: relative;
          width: 100%;
          min-height: 420px;
          background: #FFFFFF;
          border-radius: 18px;
          border: 1px solid rgba(255, 193, 7, 0.3);
          box-shadow: 0 20px 48px rgba(255, 107, 0, 0.08), 0 4px 14px rgba(0, 0, 0, 0.03);
          padding: 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }

        .flt-contact-hero-visual-backdrop {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 40%, rgba(255, 243, 196, 0.6) 0%, transparent 68%);
          pointer-events: none;
        }

        .flt-contact-hero-node-center {
          position: relative;
          margin: auto;
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 60%, #FFC107 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          box-shadow: 0 10px 32px rgba(255, 107, 0, 0.45);
          z-index: 2;
          text-align: center;
          animation: fltFloat 4s ease-in-out infinite;
        }

        @keyframes fltFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        .flt-contact-hero-pills {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          position: relative;
          z-index: 2;
        }

        .flt-contact-hero-pill {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          background: #FFFFFF;
          border: 1px solid #EFE5D5;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 600;
          color: #222222;
          box-shadow: 0 4px 12px rgba(21, 21, 21, 0.04);
          transition: transform 0.2s ease, border-color 0.2s ease;
        }

        .flt-contact-hero-pill:hover {
          transform: translateY(-2px);
          border-color: #FF6B00;
        }

        .flt-contact-pill-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: #FFF3C4;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FF6B00;
          flex-shrink: 0;
        }

        /* ==========================================================================
           SECTION 02 – CONTACT INFORMATION
           ========================================================================== */
        .flt-contact-info-section {
          position: relative;
          padding-block: clamp(56px, 7vw, 92px);
          background-color: #FFFDF8;
          border-bottom: 1px solid #EFE5D5;
        }

        .flt-contact-section-header {
          text-align: center;
          max-width: 800px;
          margin-inline: auto;
          margin-bottom: clamp(36px, 5vw, 56px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .flt-contact-section-title {
          font-size: clamp(2rem, 3.4vw, 2.75rem);
          font-weight: 850;
          line-height: 1.2;
          letter-spacing: -0.025em;
          color: #222222;
        }

        .flt-contact-section-desc {
          font-size: clamp(1rem, 1.25vw, 1.15rem);
          color: #666666;
          line-height: 1.7;
        }

        .flt-contact-cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        @media (max-width: 1040px) {
          .flt-contact-cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 580px) {
          .flt-contact-cards-grid {
            grid-template-columns: 1fr;
          }
        }

        .flt-contact-card {
          background: #FFFFFF;
          border: 1px solid #EFE5D5;
          border-radius: 14px;
          padding: 26px 22px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 14px;
          box-shadow: 0 4px 16px rgba(21, 21, 21, 0.04);
          transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, border-color 0.24s ease;
          position: relative;
          overflow: hidden;
        }

        .flt-contact-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(255, 107, 0, 0.12);
          border-color: #FF8C00;
        }

        .flt-contact-card-icon-wrap {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background: linear-gradient(135deg, rgba(255, 107, 0, 0.1) 0%, rgba(255, 193, 7, 0.2) 100%);
          border: 1px solid rgba(255, 107, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FF6B00;
        }

        .flt-contact-card-label {
          font-size: 0.82rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #8C4700;
        }

        .flt-contact-card-value {
          font-size: 1.05rem;
          font-weight: 750;
          color: #222222;
          word-break: break-word;
          line-height: 1.4;
        }

        .flt-contact-card-desc {
          font-size: 0.875rem;
          color: #666666;
          line-height: 1.5;
        }

        .flt-contact-card-action {
          margin-top: auto;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.88rem;
          font-weight: 700;
          color: #FF6B00;
          transition: color 0.2s ease, transform 0.2s ease;
          text-decoration: none;
        }

        .flt-contact-card-action:hover {
          color: #FF8C00;
          transform: translateX(3px);
        }

        /* Location Verified Notice */
        .flt-contact-location-meta {
          margin-top: 24px;
          padding: 16px 20px;
          border-radius: 10px;
          background-color: #FFF9EC;
          border: 1px solid rgba(255, 193, 7, 0.5);
          display: flex;
          align-items: center;
          gap: 14px;
          font-size: 0.9rem;
          color: #666666;
          line-height: 1.6;
        }

        /* Official Office Locations Grid (Malaysia & India) */
        .flt-contact-offices-wrap {
          margin-top: clamp(40px, 5vw, 60px);
          padding-top: clamp(32px, 4vw, 48px);
          border-top: 1px dashed #E5D7C3;
        }

        .flt-contact-offices-header {
          text-align: center;
          max-width: 680px;
          margin-inline: auto;
          margin-bottom: clamp(24px, 3.5vw, 36px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .flt-contact-offices-title {
          font-size: clamp(1.5rem, 2.4vw, 2rem);
          font-weight: 850;
          color: #222222;
          letter-spacing: -0.02em;
          margin: 0;
        }

        .flt-contact-offices-subtitle {
          font-size: 0.95rem;
          color: #666666;
          line-height: 1.6;
          margin: 0;
        }

        .flt-contact-offices-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 26px;
        }

        @media (max-width: 860px) {
          .flt-contact-offices-grid {
            grid-template-columns: 1fr;
          }
        }

        .flt-contact-office-card {
          background: #FFFFFF;
          border: 1px solid #EFE5D5;
          border-top: 4px solid #FF6B00;
          border-radius: 14px;
          padding: clamp(22px, 3vw, 30px);
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-shadow: 0 4px 18px rgba(21, 21, 21, 0.05);
          height: 100%;
          transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, border-color 0.24s ease;
        }

        .flt-contact-office-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 14px 32px rgba(255, 107, 0, 0.12);
          border-color: #FF8C00;
        }

        .flt-office-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: 100%;
        }

        .flt-office-badge {
          display: inline-flex;
          align-items: center;
          padding: 4px 12px;
          border-radius: 9999px;
          background: rgba(255, 107, 0, 0.1);
          border: 1px solid rgba(255, 107, 0, 0.25);
          color: #8C4700;
          font-size: 0.75rem;
          font-weight: 750;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .flt-office-heading {
          font-size: clamp(1.2rem, 1.6vw, 1.4rem);
          font-weight: 850;
          color: #222222;
          margin: 0;
          letter-spacing: -0.015em;
        }

        .flt-office-body {
          flex: 1;
        }

        .flt-office-full-address {
          font-size: 0.95rem;
          color: #444444;
          line-height: 1.7;
          margin: 0;
        }

        .flt-structured-address-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 0.9rem;
        }

        .flt-structured-row {
          display: flex;
          align-items: baseline;
          gap: 10px;
          padding-bottom: 6px;
          border-bottom: 1px dashed #F0E8DC;
        }

        .flt-structured-row:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .flt-structured-key {
          font-weight: 700;
          color: #8C4700;
          min-width: 110px;
          flex-shrink: 0;
          font-size: 0.85rem;
        }

        .flt-structured-val {
          color: #222222;
          font-weight: 550;
        }

        .flt-office-full-note {
          margin-top: 14px;
          padding: 10px 14px;
          border-radius: 8px;
          background: #FFFDF8;
          border: 1px solid #EFE5D5;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .flt-full-note-label {
          font-size: 0.74rem;
          font-weight: 700;
          color: #8C4700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .flt-full-note-text {
          font-size: 0.86rem;
          color: #555555;
          line-height: 1.5;
          margin: 0;
        }

        .flt-office-footer-bar {
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid #F2ECE1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
        }

        .flt-office-footer-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.82rem;
          font-weight: 700;
          color: #FF6B00;
        }

        .flt-office-maps-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.82rem;
          font-weight: 700;
          color: #8C4700;
          text-decoration: none;
          padding: 4px 10px;
          border-radius: 6px;
          background: #FFF9EC;
          border: 1px solid #FFE5B4;
          transition: all 0.2s ease;
        }

        .flt-office-maps-link:hover {
          color: #FF6B00;
          border-color: #FF6B00;
          background: #FFEED1;
        }

        /* ==========================================================================
           INTERACTIVE MAP SECTION
           ========================================================================== */
        .flt-contact-map-section {
          margin-top: clamp(40px, 5vw, 60px);
          padding-top: clamp(32px, 4vw, 48px);
          border-top: 1px dashed #E5D7C3;
        }

        .flt-contact-map-header {
          text-align: center;
          max-width: 760px;
          margin-inline: auto;
          margin-bottom: clamp(24px, 3.5vw, 36px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
        }

        .flt-contact-map-title {
          font-size: clamp(1.6rem, 2.6vw, 2.2rem);
          font-weight: 850;
          color: #222222;
          letter-spacing: -0.025em;
          margin: 0;
        }

        .flt-contact-map-desc {
          font-size: clamp(0.95rem, 1.2vw, 1.05rem);
          color: #666666;
          line-height: 1.65;
          margin: 0;
        }

        /* Map Container */
        .flt-offices-map-container {
          background: #FFFFFF;
          border: 1px solid #EFE5D5;
          border-radius: 16px;
          padding: clamp(16px, 2.5vw, 24px);
          box-shadow: 0 6px 24px rgba(21, 21, 21, 0.05);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .flt-map-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .flt-map-filter-group {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }

        .flt-map-pill-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 9999px;
          border: 1px solid #EFE5D5;
          background: #FFFDF8;
          color: #555555;
          font-size: 0.85rem;
          font-weight: 650;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .flt-map-pill-btn:hover {
          border-color: #FF8C00;
          color: #FF6B00;
          background: #FFF9EC;
        }

        .flt-map-pill-btn.active {
          background: #FF6B00;
          color: #FFFFFF;
          border-color: #FF6B00;
          box-shadow: 0 2px 8px rgba(255, 107, 0, 0.35);
        }

        .flt-pill-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .flt-map-quick-zoom {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .flt-map-zoom-btn {
          width: 34px;
          height: 34px;
          border-radius: 8px;
          border: 1px solid #E5D7C3;
          background: #FFFFFF;
          color: #444444;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .flt-map-zoom-btn:hover {
          border-color: #FF6B00;
          color: #FF6B00;
          background: #FFF9EC;
        }

        .flt-map-canvas-wrap {
          position: relative;
          width: 100%;
          height: clamp(380px, 45vw, 520px);
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #E8DFCF;
          background: #F8F6F0;
        }

        .flt-map-canvas {
          width: 100%;
          height: 100%;
          z-index: 1;
        }

        .flt-map-loading-overlay,
        .flt-map-error-overlay {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: rgba(255, 253, 248, 0.92);
          z-index: 10;
          gap: 12px;
          padding: 24px;
          text-align: center;
          color: #666666;
          font-size: 0.92rem;
        }

        .flt-map-loading-spinner {
          width: 36px;
          height: 36px;
          border: 3px solid rgba(255, 107, 0, 0.2);
          border-top-color: #FF6B00;
          border-radius: 50%;
          animation: fltSpin 0.8s linear infinite;
        }

        @keyframes fltSpin {
          to { transform: rotate(360deg); }
        }

        .flt-map-offices-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        @media (max-width: 768px) {
          .flt-map-offices-grid {
            grid-template-columns: 1fr;
          }
        }

        .flt-map-office-card {
          background: #FFFDF8;
          border: 1px solid #EFE5D5;
          border-radius: 12px;
          padding: 18px 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          cursor: pointer;
          transition: all 0.22s ease;
        }

        .flt-map-office-card:hover {
          border-color: #FF8C00;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(255, 107, 0, 0.08);
        }

        .flt-map-office-card.selected {
          border-color: #FF6B00;
          background: #FFFFFF;
          box-shadow: 0 6px 20px rgba(255, 107, 0, 0.12);
        }

        .flt-map-card-header {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .flt-map-card-icon-wrap {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: linear-gradient(135deg, rgba(255, 107, 0, 0.12) 0%, rgba(255, 193, 7, 0.2) 100%);
          border: 1px solid rgba(255, 107, 0, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FF6B00;
          flex-shrink: 0;
        }

        .flt-map-card-kicker {
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #8C4700;
        }

        .flt-map-card-title {
          font-size: 1.05rem;
          font-weight: 850;
          color: #222222;
          margin: 0;
          letter-spacing: -0.015em;
        }

        .flt-map-badge-country {
          padding: 3px 8px;
          border-radius: 6px;
          background: rgba(255, 107, 0, 0.08);
          border: 1px solid rgba(255, 107, 0, 0.2);
          color: #FF6B00;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .flt-map-card-address {
          font-size: 0.88rem;
          color: #555555;
          line-height: 1.5;
          margin: 0;
        }

        .flt-map-card-meta {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          color: #777777;
        }

        .flt-map-card-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: auto;
          padding-top: 10px;
          border-top: 1px solid #F0E6D8;
        }

        .flt-map-btn-focus {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 12px;
          border-radius: 6px;
          background: #FFF4E5;
          color: #8C4700;
          border: 1px solid #FFE0B2;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .flt-map-btn-focus:hover {
          background: #FFE5C4;
          color: #FF6B00;
        }

        .flt-map-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 12px;
          border-radius: 6px;
          background: #FF6B00;
          color: #FFFFFF;
          text-decoration: none;
          font-size: 0.8rem;
          font-weight: 700;
          transition: background-color 0.2s ease;
        }

        .flt-map-btn-primary:hover {
          background: #FF8C00;
        }

        .flt-map-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 12px;
          border-radius: 6px;
          background: #FFFFFF;
          color: #555555;
          border: 1px solid #E0D5C5;
          text-decoration: none;
          font-size: 0.8rem;
          font-weight: 600;
          transition: all 0.2s ease;
        }

        .flt-map-btn-secondary:hover {
          border-color: #FF6B00;
          color: #FF6B00;
        }

        /* ==========================================================================
           SECTION 03 – CONTACT FORM
           ========================================================================== */
        .flt-contact-form-section {
          position: relative;
          padding-block: clamp(60px, 8vw, 100px);
          background: linear-gradient(180deg, #FFFDF8 0%, #FFF9EC 100%);
          border-bottom: 1px solid #EFE5D5;
        }

        .flt-contact-form-wrapper {
          max-width: 900px;
          margin-inline: auto;
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid #EFE5D5;
          box-shadow: 0 16px 44px rgba(21, 21, 21, 0.06), 0 4px 16px rgba(255, 107, 0, 0.05);
          padding: clamp(28px, 4.5vw, 54px);
        }

        .flt-contact-notice-box {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 16px 20px;
          border-radius: 10px;
          background: #FFF9EC;
          border: 1px solid #FFC107;
          color: #8C4700;
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: 32px;
        }

        .flt-contact-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
        }

        @media (max-width: 768px) {
          .flt-contact-form-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }
        }

        .flt-contact-form-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .flt-contact-form-group--full {
          grid-column: 1 / -1;
        }

        .flt-contact-label {
          font-size: 0.92rem;
          font-weight: 700;
          color: #222222;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .flt-contact-required-mark {
          color: #FF6B00;
          margin-left: 3px;
        }

        .flt-contact-optional-text {
          font-size: 0.8rem;
          font-weight: 500;
          color: #888888;
        }

        .flt-contact-input,
        .flt-contact-select,
        .flt-contact-textarea {
          width: 100%;
          padding: 13px 16px;
          border-radius: 8px;
          background-color: #FFFFFF;
          border: 1.5px solid #DED6C7;
          color: #222222;
          font-family: inherit;
          font-size: 0.96rem;
          transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
          outline: none;
          box-sizing: border-box;
        }

        .flt-contact-input:focus,
        .flt-contact-select:focus,
        .flt-contact-textarea:focus {
          border-color: #FF6B00;
          box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.16);
          background-color: #FFFDF8;
        }

        .flt-contact-input--error,
        .flt-contact-select--error,
        .flt-contact-textarea--error {
          border-color: #E53935 !important;
          background-color: #FFFBFB;
        }

        .flt-contact-input--error:focus,
        .flt-contact-select--error:focus,
        .flt-contact-textarea--error:focus {
          box-shadow: 0 0 0 3px rgba(229, 57, 53, 0.16) !important;
        }

        .flt-phone-input-wrap:focus-within .flt-phone-input-box {
          border-color: #FF6B00 !important;
          box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.16) !important;
          background-color: #FFFDF8 !important;
        }

        .flt-phone-input-wrap--error .flt-phone-input-box {
          border-color: #E53935 !important;
          background-color: #FFFBFB !important;
        }

        .flt-phone-input-wrap--error:focus-within .flt-phone-input-box {
          box-shadow: 0 0 0 3px rgba(229, 57, 53, 0.16) !important;
        }

        .flt-contact-error-msg {
          font-size: 0.82rem;
          color: #D32F2F;
          display: flex;
          align-items: center;
          gap: 5px;
          font-weight: 600;
        }

        .flt-contact-textarea {
          resize: vertical;
          min-height: 120px;
          line-height: 1.6;
        }

        /* Preferred Contact Method Radio Group */
        .flt-contact-radio-options {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        @media (max-width: 520px) {
          .flt-contact-radio-options {
            grid-template-columns: 1fr;
          }
        }

        .flt-contact-radio-card {
          position: relative;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 14px;
          border: 1.5px solid #DED6C7;
          border-radius: 8px;
          background: #FFFFFF;
          cursor: pointer;
          font-size: 0.92rem;
          font-weight: 600;
          color: #333333;
          transition: all 0.2s ease;
        }

        .flt-contact-radio-card:hover {
          border-color: #FF8C00;
          background: #FFFDF8;
        }

        .flt-contact-radio-card--active {
          border-color: #FF6B00;
          background: #FFF9EC;
          color: #8C4700;
          font-weight: 700;
        }

        .flt-contact-radio-card input {
          accent-color: #FF6B00;
          width: 16px;
          height: 16px;
        }

        /* Privacy Policy Consent Checkbox */
        .flt-contact-checkbox-row {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-top: 6px;
        }

        .flt-contact-checkbox-row input[type="checkbox"] {
          width: 19px;
          height: 19px;
          accent-color: #FF6B00;
          margin-top: 2px;
          cursor: pointer;
          flex-shrink: 0;
        }

        .flt-contact-checkbox-label {
          font-size: 0.89rem;
          color: #555555;
          line-height: 1.55;
          cursor: pointer;
        }

        .flt-contact-policy-link {
          color: #FF6B00;
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 3px;
          transition: color 0.2s ease;
        }

        .flt-contact-policy-link:hover {
          color: #FF8C00;
        }

        /* Submit Button Area */
        .flt-contact-submit-area {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 10px;
        }

        .flt-contact-submit-btn {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 16px 32px;
          border-radius: 9px;
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 60%, #FFC107 100%);
          color: #FFFFFF;
          font-size: 1.05rem;
          font-weight: 750;
          letter-spacing: 0.01em;
          border: none;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(255, 107, 0, 0.32);
          transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
        }

        .flt-contact-submit-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.05);
          box-shadow: 0 12px 30px rgba(255, 107, 0, 0.4);
        }

        .flt-contact-submit-btn:focus-visible {
          outline: 3px solid #FF6B00;
          outline-offset: 2px;
        }

        /* Handoff Modal / Notice Box on Valid Submit */
        .flt-contact-handoff-banner {
          margin-top: 24px;
          padding: 24px;
          border-radius: 12px;
          background: #FFF9EC;
          border: 1.5px solid #FFC107;
          display: flex;
          flex-direction: column;
          gap: 16px;
          animation: fltFadeIn 0.3s ease;
        }

        @keyframes fltFadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .flt-contact-handoff-title {
          font-size: 1.05rem;
          font-weight: 800;
          color: #8C4700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .flt-contact-handoff-text {
          font-size: 0.92rem;
          color: #444444;
          line-height: 1.65;
        }

        .flt-contact-handoff-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
        }

        /* ==========================================================================
           SECTION 04 – CLOSING MESSAGE
           ========================================================================== */
        .flt-contact-closing-section {
          position: relative;
          padding-block: clamp(68px, 9vw, 110px);
          background: radial-gradient(circle at 50% 30%, rgba(255, 193, 7, 0.18) 0%, transparent 65%),
                      radial-gradient(circle at 10% 80%, rgba(255, 107, 0, 0.12) 0%, transparent 45%),
                      #151515;
          color: #FFFFFF;
          overflow: hidden;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .flt-contact-closing-card {
          text-align: center;
          max-width: 860px;
          margin-inline: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
          position: relative;
          z-index: 2;
        }

        .flt-contact-closing-badge {
          background-color: rgba(255, 193, 7, 0.14);
          border: 1px solid rgba(255, 193, 7, 0.4);
          color: #FFC107;
        }

        .flt-contact-closing-quote {
          font-size: clamp(2rem, 3.8vw, 3.2rem);
          font-weight: 850;
          line-height: 1.22;
          letter-spacing: -0.025em;
          color: #FFFFFF;
        }

        .flt-contact-closing-invitation {
          font-size: clamp(1.2rem, 1.8vw, 1.6rem);
          font-weight: 600;
          color: #FFE5A3;
          line-height: 1.5;
        }

        .flt-contact-closing-cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          justify-content: center;
          margin-top: 12px;
        }

        .flt-contact-closing-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 15px 32px;
          border-radius: 8px;
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 60%, #FFC107 100%);
          color: #FFFFFF;
          font-size: 1rem;
          font-weight: 750;
          border: none;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(255, 107, 0, 0.35);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          text-decoration: none;
        }

        .flt-contact-closing-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(255, 107, 0, 0.48);
          color: #FFFFFF;
        }

        .flt-contact-closing-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 14px 28px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.08);
          color: #FFFFFF;
          font-size: 0.98rem;
          font-weight: 700;
          border: 1px solid rgba(255, 255, 255, 0.22);
          cursor: pointer;
          transition: all 0.2s ease;
          text-decoration: none;
        }

        .flt-contact-closing-ghost:hover {
          background: rgba(255, 255, 255, 0.16);
          border-color: #FFC107;
          color: #FFC107;
          transform: translateY(-2px);
        }

        @media (prefers-reduced-motion: reduce) {
          .flt-contact-hero-node-center {
            animation: none;
          }
          .flt-contact-card,
          .flt-contact-btn-primary,
          .flt-contact-btn-secondary,
          .flt-contact-submit-btn,
          .flt-contact-closing-btn {
            transition: none !important;
          }
        }
      `}</style>

      {/* =====================================================================
          SECTION 01 – CONTACT HERO (Digital Universe Experience)
          ===================================================================== */}
      <section className="flt-contact-hero" aria-label="Contact Hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="subtle" nodeCount={32} />
        <div className="flt-contact-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-contact-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-contact-hero-content">
              <div className="flt-contact-badge">
                <span className="flt-contact-badge-dot"></span>
                <span>Direct Communication &amp; Consultation</span>
              </div>

              <h1 className="flt-contact-hero-headline">
                Every Great Journey Begins with a{' '}
                <span className="flt-contact-gradient-text">Conversation.</span>
              </h1>

              <p className="flt-contact-hero-lead">
                Have an idea, a business challenge or a technology requirement?{' '}
                <span className="flt-contact-highlight-orange">We would love to hear about it.</span>
              </p>

              <p className="flt-contact-hero-body">
                Whether you are exploring a new website, looking to adopt AI, improving your digital
                presence or seeking better business processes, our team is ready to understand your
                requirements.
              </p>

              <div className="flt-contact-hero-actions">
                <a href="#contact-form" className="flt-contact-btn-primary">
                  <span>Send an Enquiry</span>
                  <ArrowRight size={18} />
                </a>
                <a href="#contact-info" className="flt-contact-btn-secondary">
                  <span>View Contact Details</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Visual Theme: Communication, Collaboration, Business Enquiries & Technology */}
            <ScrollReveal animation="scale-up" delay={150}>
              <TiltCard perspective={1200}>
                <div className="flt-contact-hero-visual-card">
                  <div className="flt-contact-hero-visual-backdrop"></div>

                  {/* Top Badge */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2 }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#8C4700', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Faithandlifetech Connect
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#FF6B00', fontWeight: 700 }}>
                      <Sparkles size={14} /> Open For Enquiries
                    </span>
                  </div>

                  {/* Floating Central Collaboration Hub */}
                  <div className="flt-contact-hero-node-center">
                    <MessageSquare size={32} />
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.08em', marginTop: '6px' }}>
                      CONNECT
                    </span>
                  </div>

                  {/* Collaboration Pillars */}
                  <div className="flt-contact-hero-pills">
                    <div className="flt-contact-hero-pill">
                      <div className="flt-contact-pill-icon">
                        <Mail size={16} />
                      </div>
                      <span>Business Enquiries</span>
                    </div>
                    <div className="flt-contact-hero-pill">
                      <div className="flt-contact-pill-icon">
                        <Sparkles size={16} />
                      </div>
                      <span>AI &amp; Tech Solutions</span>
                    </div>
                    <div className="flt-contact-hero-pill">
                      <div className="flt-contact-pill-icon">
                        <Globe size={16} />
                      </div>
                      <span>Web &amp; Digital Growth</span>
                    </div>
                    <div className="flt-contact-hero-pill">
                      <div className="flt-contact-pill-icon">
                        <Phone size={16} />
                      </div>
                      <span>Dedicated Advisory</span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="VERIFIED COMMUNICATION CHANNELS" />

      {/* =====================================================================
          SECTION 02 – CONTACT INFORMATION
          ===================================================================== */}
      <section id="contact-info" className="flt-contact-info-section" aria-label="Contact Information" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // COMMS.04" />
        <div className="flt-contact-container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-contact-section-header">
              <div className="flt-contact-badge">
                <span className="flt-contact-badge-dot"></span>
                <span>Faithandlifetech Official Channels</span>
              </div>
              <h2 className="flt-contact-section-title">
                Let&apos;s <span className="flt-contact-gradient-text">Connect.</span>
              </h2>
              <p className="flt-contact-section-desc">
                Reach out through our verified channels. Whether you prefer email, telephone or
                exploring our web solutions, we are here to assist your organisation.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-contact-cards-grid">
            {/* Email Card */}
            <TiltCard>
              <div className="flt-contact-card" style={{ height: '100%' }}>
                <div className="flt-contact-card-icon-wrap" aria-hidden="true">
                  <Mail size={24} />
                </div>
                <div className="flt-contact-card-label">Email Us</div>
                <div className="flt-contact-card-value">
                  <a
                    href="mailto:reachus@faithandlifetech.com"
                    className="flt-contact-policy-link"
                    aria-label="Send email to reachus@faithandlifetech.com"
                  >
                    reachus@faithandlifetech.com
                  </a>
                </div>
                <div className="flt-contact-card-desc">
                  For project proposals, corporate partnerships, and service enquiries.
                </div>
                <a
                  href="mailto:reachus@faithandlifetech.com"
                  className="flt-contact-card-action"
                  aria-label="Write an email to reachus@faithandlifetech.com"
                >
                  <span>Write an Email</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </TiltCard>

            {/* Phone Card */}
            <TiltCard delay={50}>
              <div className="flt-contact-card" style={{ height: '100%' }}>
                <div className="flt-contact-card-icon-wrap" aria-hidden="true">
                  <Phone size={24} />
                </div>
                <div className="flt-contact-card-label">Call Us</div>
                <div className="flt-contact-card-value">
                  <a
                    href="tel:+917530064066"
                    className="flt-contact-policy-link"
                    aria-label="Call +91 75300 64066"
                  >
                    +91 75300 64066
                  </a>
                </div>
                <div className="flt-contact-card-desc">
                  Speak directly with our representatives during business hours.
                </div>
                <a
                  href="tel:+917530064066"
                  className="flt-contact-card-action"
                  aria-label="Dial phone number +91 75300 64066"
                >
                  <span>Call Directly</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </TiltCard>

            {/* WhatsApp Card */}
            <TiltCard delay={100}>
              <div className="flt-contact-card" style={{ height: '100%' }}>
                <div className="flt-contact-card-icon-wrap" aria-hidden="true">
                  <MessageCircle size={24} />
                </div>
                <div className="flt-contact-card-label">WhatsApp</div>
                <div className="flt-contact-card-value">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flt-contact-policy-link"
                    aria-label="Chat on WhatsApp +91 75300 64066 (opens in new tab)"
                  >
                    +91 75300 64066
                  </a>
                </div>
                <div className="flt-contact-card-desc">
                  Chat directly with our advisory desk for rapid project coordination.
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flt-contact-card-action"
                  aria-label="Message on WhatsApp +91 75300 64066"
                >
                  <span>Chat on WhatsApp</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </TiltCard>

            {/* Website Card */}
            <TiltCard delay={150}>
              <div className="flt-contact-card" style={{ height: '100%' }}>
                <div className="flt-contact-card-icon-wrap" aria-hidden="true">
                  <Globe size={24} />
                </div>
                <div className="flt-contact-card-label">Official Website</div>
                <div className="flt-contact-card-value">
                  <a
                    href="https://www.faithandlifetech.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flt-contact-policy-link"
                    aria-label="Visit official website www.faithandlifetech.com (opens in new tab)"
                  >
                    www.faithandlifetech.com
                  </a>
                </div>
                <div className="flt-contact-card-desc">
                  Explore our full service offerings, industries, insights and solutions.
                </div>
                <a
                  href="https://www.faithandlifetech.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flt-contact-card-action"
                  aria-label="Open www.faithandlifetech.com in new window"
                >
                  <span>Visit Portal</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </TiltCard>
          </div>

          {/* =====================================================================
              OFFICIAL OFFICE LOCATIONS (Separate Cards - Malaysia & India)
              ===================================================================== */}
          <div className="flt-contact-offices-wrap" aria-label="Official Office Locations">
            <div className="flt-contact-offices-header">
              <div className="flt-contact-badge" style={{ marginBottom: 0 }}>
                <span className="flt-contact-badge-dot"></span>
                <span>Corporate Presence</span>
              </div>
              <h3 className="flt-contact-offices-title">
                Official Office <span className="flt-contact-gradient-text">Locations</span>
              </h3>
              <p className="flt-contact-offices-subtitle">
                Faithandlifetech operates through official registered offices in Malaysia and India, serving enterprises and organisations worldwide.
              </p>
            </div>

            <div className="flt-contact-offices-grid">
              {/* Malaysia Headquarters Card */}
              <TiltCard>
                <div className="flt-contact-office-card">
                  <div className="flt-office-card-top">
                    <div className="flt-contact-card-icon-wrap" aria-hidden="true">
                      <MapPin size={24} />
                    </div>
                    <div className="flt-office-badge">
                      <span>Headquarters</span>
                    </div>
                  </div>

                  <div className="flt-contact-card-label">Corporate Headquarters</div>
                  <h4 className="flt-office-heading">{COMPANY_OFFICES.malaysia.label}</h4>

                  <div className="flt-office-body">
                    <div className="flt-structured-address-list">
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">Building No:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.malaysia.structured.buildingNo}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">Locality:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.malaysia.structured.locality}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">City:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.malaysia.structured.city}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">District:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.malaysia.structured.district}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">State:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.malaysia.structured.state}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">PIN Code:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.malaysia.structured.pinCode}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">Country:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.malaysia.structured.country}</span>
                      </div>
                    </div>

                    <div className="flt-office-full-note">
                      <span className="flt-full-note-label">Full Address:</span>
                      <p className="flt-full-note-text">{COMPANY_OFFICES.malaysia.fullAddress}</p>
                    </div>
                  </div>

                  <div className="flt-office-footer-bar">
                    <div className="flt-office-footer-tag">
                      <MapPin size={14} />
                      <span>Kuala Lumpur, Malaysia</span>
                    </div>
                    <a
                      href={COMPANY_OFFICES.malaysia.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flt-office-maps-link"
                      aria-label="Open Malaysia Headquarters in Google Maps (opens in new tab)"
                    >
                      <span>Google Maps</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </TiltCard>

              {/* India Office Card (Structured format) */}
              <TiltCard delay={50}>
                <div className="flt-contact-office-card">
                  <div className="flt-office-card-top">
                    <div className="flt-contact-card-icon-wrap" aria-hidden="true">
                      <MapPin size={24} />
                    </div>
                    <div className="flt-office-badge">
                      <span>Operations &amp; Delivery</span>
                    </div>
                  </div>

                  <div className="flt-contact-card-label">Regional Office</div>
                  <h4 className="flt-office-heading">{COMPANY_OFFICES.india.label}</h4>

                  <div className="flt-office-body">
                    <div className="flt-structured-address-list">
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">Building No:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.india.structured.buildingNo}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">Locality:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.india.structured.locality}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">City:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.india.structured.city}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">District:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.india.structured.district}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">State:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.india.structured.state}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">PIN Code:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.india.structured.pinCode}</span>
                      </div>
                      <div className="flt-structured-row">
                        <span className="flt-structured-key">Country:</span>
                        <span className="flt-structured-val">{COMPANY_OFFICES.india.structured.country}</span>
                      </div>
                    </div>

                    <div className="flt-office-full-note">
                      <span className="flt-full-note-label">Full Address:</span>
                      <p className="flt-full-note-text">{COMPANY_OFFICES.india.fullAddress}</p>
                    </div>
                  </div>

                  <div className="flt-office-footer-bar">
                    <div className="flt-office-footer-tag">
                      <MapPin size={14} />
                      <span>Madurai, Tamil Nadu, India</span>
                    </div>
                    <a
                      href={COMPANY_OFFICES.india.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flt-office-maps-link"
                      aria-label="Open India Office in Google Maps (opens in new tab)"
                    >
                      <span>Google Maps</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>

          {/* =====================================================================
              FIND OUR OFFICES – INTERACTIVE MAP SECTION
              ===================================================================== */}
          <div className="flt-contact-map-section" aria-label="Find Our Offices Interactive Map">
            <div className="flt-contact-map-header">
              <div className="flt-contact-badge" style={{ marginBottom: 0 }}>
                <span className="flt-contact-badge-dot"></span>
                <span>Interactive Global Map</span>
              </div>
              <h3 className="flt-contact-map-title">
                Find Our <span className="flt-contact-gradient-text">Offices</span>
              </h3>
              <p className="flt-contact-map-desc">
                Connect with Faithandlifetech at our Malaysia Headquarters and India Office. Explore both locations on the map.
              </p>
            </div>

            <OfficesMap />
          </div>

          {/* Business Transparency & Verified Location Instruction Compliance */}
          <div className="flt-contact-location-meta">
            <Shield size={20} color="#FF6B00" style={{ flexShrink: 0 }} />
            <div>
              <strong>Faithandlifetech Corporate Operations:</strong> Operating through our
              Malaysia Headquarters (Kuala Lumpur) and India Office (Madurai, Tamil Nadu), delivering
              technology, AI enablement, and digital consulting solutions to clients worldwide. Public
              business address and service-area appointments are coordinated upon verified enquiry.
            </div>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="gradient" tag="PROJECT REQUIREMENTS &amp; SERVICE INQUIRY" />

      {/* =====================================================================
          SECTION 03 – CONTACT FORM
          ===================================================================== */}
      <section id="contact-form" className="flt-contact-form-section" aria-label="Contact Form" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // ENQUIRY.FORM" />
        <div className="flt-contact-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-contact-section-header">
            <div className="flt-contact-badge">
              <span className="flt-contact-badge-dot"></span>
              <span>Project &amp; Service Enquiries</span>
            </div>
            <h2 className="flt-contact-section-title">
              Tell Us How We Can <span className="flt-contact-gradient-text">Help.</span>
            </h2>
            <p className="flt-contact-section-desc">
              Please provide your requirement details below. Our team reviews every enquiry carefully
              to understand your objectives and prepare relevant solutions.
            </p>
          </div>

          <div className="flt-contact-form-wrapper">
            {/* Form Backend Integration Status Notice */}
            <div className="flt-contact-notice-box" role="status">
              <AlertCircle size={22} color="#FF6B00" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Notice:</strong> Complete frontend validation is active. For immediate
                booking or urgent proposals, you can also write directly to{' '}
                <a
                  href="mailto:reachus@faithandlifetech.com"
                  className="flt-contact-policy-link"
                >
                  reachus@faithandlifetech.com
                </a>{' '}
                or call{' '}
                <a href="tel:+917530064066" className="flt-contact-policy-link">
                  +91 75300 64066
                </a>
                .
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="flt-contact-form-grid">
                {/* 1. Full Name */}
                <div className="flt-contact-form-group">
                  <label htmlFor="fullName" className="flt-contact-label">
                    <span>
                      Full Name<span className="flt-contact-required-mark">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    onKeyDown={handleNameKeyDown}
                    onPaste={(e) => {
                      e.preventDefault()
                      const pasted = e.clipboardData?.getData('text') || ''
                      const clean = filterFullName(pasted)
                      const target = e.target
                      const start = target ? target.selectionStart || 0 : 0
                      const end = target ? target.selectionEnd || 0 : 0
                      const current = formData.fullName || ''
                      const combined = current.slice(0, start) + clean + current.slice(end)
                      const finalVal = filterFullName(combined)
                      setFormData((prev) => ({ ...prev, fullName: finalVal }))
                      if (errors.fullName) validateField('fullName', finalVal)
                    }}
                    onBlur={handleBlur}
                    placeholder="Enter your full name"
                    className={`flt-contact-input ${
                      touched.fullName && errors.fullName ? 'flt-contact-input--error' : ''
                    }`}
                    aria-required="true"
                    aria-invalid={touched.fullName && Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  />
                  {touched.fullName && errors.fullName && (
                    <span id="fullName-error" className="flt-contact-error-msg">
                      <AlertCircle size={14} /> {errors.fullName}
                    </span>
                  )}
                </div>

                {/* 2. Business / Organisation Name */}
                <div className="flt-contact-form-group">
                  <label htmlFor="businessName" className="flt-contact-label">
                    <span>Business / Organisation Name</span>
                    <span className="flt-contact-optional-text">Optional</span>
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Company, Startup or Practice name"
                    className="flt-contact-input"
                  />
                </div>

                {/* 3. Email Address */}
                <div className="flt-contact-form-group">
                  <label htmlFor="email" className="flt-contact-label">
                    <span>
                      Email Address<span className="flt-contact-required-mark">*</span>
                    </span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="name@company.com"
                    className={`flt-contact-input ${
                      touched.email && errors.email ? 'flt-contact-input--error' : ''
                    }`}
                    aria-required="true"
                    aria-invalid={touched.email && Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {touched.email && errors.email && (
                    <span id="email-error" className="flt-contact-error-msg">
                      <AlertCircle size={14} /> {errors.email}
                    </span>
                  )}
                </div>

                {/* 4. Phone Number */}
                <div className="flt-contact-form-group">
                  <label htmlFor="phone" className="flt-contact-label">
                    <span>
                      Phone Number<span className="flt-contact-required-mark">*</span>
                    </span>
                  </label>
                  <CountryPhoneInput
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, phone: e.target.value }))
                      if (errors.phone) {
                        validateField('phone', e.target.value)
                      }
                    }}
                    onBlur={() => {
                      setTouched((prev) => ({ ...prev, phone: true }))
                      validateField('phone', formData.phone)
                    }}
                    error={errors.phone}
                    touched={touched.phone}
                    ariaDescribedBy={errors.phone ? 'phone-error' : undefined}
                  />
                  {touched.phone && errors.phone && (
                    <span id="phone-error" className="flt-contact-error-msg" style={{ marginTop: '5px' }}>
                      <AlertCircle size={14} /> {errors.phone}
                    </span>
                  )}
                </div>

                {/* 5. Type of Enquiry */}
                <div className="flt-contact-form-group">
                  <label htmlFor="enquiryType" className="flt-contact-label">
                    <span>
                      Type of Enquiry<span className="flt-contact-required-mark">*</span>
                    </span>
                  </label>
                  <select
                    id="enquiryType"
                    name="enquiryType"
                    value={formData.enquiryType}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`flt-contact-select ${
                      touched.enquiryType && errors.enquiryType ? 'flt-contact-select--error' : ''
                    }`}
                    aria-required="true"
                    aria-invalid={touched.enquiryType && Boolean(errors.enquiryType)}
                    aria-describedby={errors.enquiryType ? 'enquiryType-error' : undefined}
                  >
                    <option value="">Select enquiry type...</option>
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Website & Application Development">
                      Website &amp; Application Development
                    </option>
                    <option value="AI Business Solutions">AI Business Solutions</option>
                    <option value="Digital Marketing & SEO">Digital Marketing &amp; SEO</option>
                    <option value="Branding & Creative Design">Branding &amp; Creative Design</option>
                    <option value="Business Automation">Business Automation</option>
                    <option value="Cloud, Email & Security Solutions">
                      Cloud, Email &amp; Security Solutions
                    </option>
                    <option value="Training & Consulting">Training &amp; Consulting</option>
                    <option value="Other">Other</option>
                  </select>
                  {touched.enquiryType && errors.enquiryType && (
                    <span id="enquiryType-error" className="flt-contact-error-msg">
                      <AlertCircle size={14} /> {errors.enquiryType}
                    </span>
                  )}
                </div>

                {/* 6. Service Interested In */}
                <div className="flt-contact-form-group">
                  <label htmlFor="serviceInterested" className="flt-contact-label">
                    <span>
                      Service Interested In<span className="flt-contact-required-mark">*</span>
                    </span>
                  </label>
                  <select
                    id="serviceInterested"
                    name="serviceInterested"
                    value={formData.serviceInterested}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`flt-contact-select ${
                      touched.serviceInterested && errors.serviceInterested
                        ? 'flt-contact-select--error'
                        : ''
                    }`}
                    aria-required="true"
                    aria-invalid={touched.serviceInterested && Boolean(errors.serviceInterested)}
                    aria-describedby={errors.serviceInterested ? 'serviceInterested-error' : undefined}
                  >
                    <option value="">Select service of interest...</option>
                    <option value="Website & Application Development">
                      Website &amp; Application Development
                    </option>
                    <option value="AI Business Solutions">AI Business Solutions</option>
                    <option value="Digital Marketing & SEO">Digital Marketing &amp; SEO</option>
                    <option value="Branding & Creative Design">Branding &amp; Creative Design</option>
                    <option value="Business Automation">Business Automation</option>
                    <option value="Cloud, Email & Security Solutions">
                      Cloud, Email &amp; Security Solutions
                    </option>
                    <option value="Training & Consulting">Training &amp; Consulting</option>
                  </select>
                  {touched.serviceInterested && errors.serviceInterested && (
                    <span id="serviceInterested-error" className="flt-contact-error-msg">
                      <AlertCircle size={14} /> {errors.serviceInterested}
                    </span>
                  )}
                </div>

                {/* 7. Brief Description of Your Requirement */}
                <div className="flt-contact-form-group flt-contact-form-group--full">
                  <label htmlFor="requirementDescription" className="flt-contact-label">
                    <span>
                      Brief Description of Your Requirement<span className="flt-contact-required-mark">*</span>
                    </span>
                  </label>
                  <textarea
                    id="requirementDescription"
                    name="requirementDescription"
                    maxLength={250}
                    value={formData.requirementDescription}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell us about your business requirements or how we can help."
                    className={`flt-contact-textarea ${
                      touched.requirementDescription && errors.requirementDescription
                        ? 'flt-contact-textarea--error'
                        : ''
                    }`}
                    aria-required="true"
                    aria-invalid={
                      touched.requirementDescription && Boolean(errors.requirementDescription)
                    }
                    aria-describedby={
                      errors.requirementDescription ? 'requirementDescription-error' : undefined
                    }
                  ></textarea>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                      alignItems: 'center',
                      marginTop: '6px',
                      fontSize: '0.82rem',
                    }}
                  >
                    <span
                      style={{
                        color: (formData.requirementDescription?.length || 0) >= 250 ? '#D32F2F' : '#777777',
                        fontWeight: (formData.requirementDescription?.length || 0) >= 250 ? 700 : 500,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {formData.requirementDescription?.length || 0} / 250 characters
                    </span>
                  </div>
                  {touched.requirementDescription && errors.requirementDescription && (
                    <span id="requirementDescription-error" className="flt-contact-error-msg" style={{ marginTop: '4px' }}>
                      <AlertCircle size={14} /> {errors.requirementDescription}
                    </span>
                  )}
                </div>

                {/* 8. Preferred Contact Method */}
                <div className="flt-contact-form-group flt-contact-form-group--full">
                  <label className="flt-contact-label">
                    <span>Preferred Contact Method</span>
                  </label>
                  <div className="flt-contact-radio-options" role="radiogroup" aria-label="Preferred Contact Method">
                    {['Email', 'Phone', 'WhatsApp'].map((method) => (
                      <label
                        key={method}
                        className={`flt-contact-radio-card ${
                          formData.preferredContactMethod === method
                            ? 'flt-contact-radio-card--active'
                            : ''
                        }`}
                      >
                        <input
                          type="radio"
                          name="preferredContactMethod"
                          value={method}
                          checked={formData.preferredContactMethod === method}
                          onChange={handleChange}
                        />
                        <span>{method}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 9. Consent to the Privacy Policy */}
                <div className="flt-contact-form-group flt-contact-form-group--full">
                  <div className="flt-contact-checkbox-row">
                    <input
                      type="checkbox"
                      id="privacyConsent"
                      name="privacyConsent"
                      checked={formData.privacyConsent}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={touched.privacyConsent && Boolean(errors.privacyConsent)}
                    />
                    <label htmlFor="privacyConsent" className="flt-contact-checkbox-label">
                      I have read and consent to the{' '}
                      <Link to="/privacy-policy" className="flt-contact-policy-link">
                        Privacy Policy
                      </Link>
                      . I agree to Faithandlifetech processing my enquiry information in accordance
                      with official data protection guidelines.<span className="flt-contact-required-mark">*</span>
                    </label>
                  </div>
                  {touched.privacyConsent && errors.privacyConsent && (
                    <span className="flt-contact-error-msg">
                      <AlertCircle size={14} /> {errors.privacyConsent}
                    </span>
                  )}
                </div>
              </div>

              {/* Honeypot field for bot spam prevention */}
              <div style={{ display: 'none', position: 'absolute', left: '-9999px', opacity: 0 }} aria-hidden="true">
                <input
                  type="text"
                  name="hp_field"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.hp_field || ''}
                  onChange={handleChange}
                />
              </div>

              {/* Submit Area */}
              <div className="flt-contact-submit-area">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flt-contact-submit-btn"
                  style={{ opacity: isSubmitting ? 0.8 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                >
                  <span>{isSubmitting ? 'Transmitting Enquiry...' : 'Send Enquiry'}</span>
                  {isSubmitting ? (
                    <Loader2 size={18} className="flt-spinner" />
                  ) : (
                    <Send size={18} />
                  )}
                </button>
              </div>
            </form>

            {/* Email Notification Status Banner */}
            {formNotice && (
              <div
                className={`flt-contact-handoff-banner ${formNotice.type}`}
                role="alert"
                style={{
                  borderLeftColor: formNotice.type === 'success' ? '#2E7D32' : '#D32F2F',
                  backgroundColor: formNotice.type === 'success' ? '#F1F8E9' : '#FFF5F5',
                }}
              >
                <div className="flt-contact-handoff-title">
                  {formNotice.type === 'success' ? (
                    <CheckCircle2 size={22} color="#2E7D32" />
                  ) : (
                    <AlertCircle size={22} color="#D32F2F" />
                  )}
                  <span style={{ color: formNotice.type === 'success' ? '#1B5E20' : '#B71C1C' }}>
                    {formNotice.title}
                  </span>
                </div>
                <p className="flt-contact-handoff-text" style={{ color: '#333333' }}>
                  {formNotice.message}
                </p>

                {formNotice.type === 'error' && formNotice.mailSubject && (
                  <div className="flt-contact-handoff-actions">
                    <a
                      href={`mailto:reachus@faithandlifetech.com?subject=${formNotice.mailSubject}&body=${formNotice.mailBody}`}
                      className="flt-contact-btn-primary"
                    >
                      <Mail size={16} />
                      <span>Open Email Client with Pre-filled Enquiry</span>
                    </a>
                    <a href="tel:+917530064066" className="flt-contact-btn-secondary">
                      <Phone size={16} />
                      <span>Call +91 75300 64066</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setFormNotice(null)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#888888',
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        textDecoration: 'underline',
                        marginLeft: 'auto',
                      }}
                    >
                      Dismiss
                    </button>
                  </div>
                )}

                {formNotice.type === 'success' && (
                  <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      onClick={() => setFormNotice(null)}
                      className="flt-contact-btn-secondary"
                      style={{ fontSize: '0.85rem', padding: '6px 14px' }}
                    >
                      Close Notification
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="FAITHANDLIFETECH PARTNERSHIP" />

      {/* =====================================================================
          SECTION 04 – CLOSING MESSAGE
          ===================================================================== */}
      <section className="flt-contact-closing-section" aria-label="Closing Message" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={28} />
        <div className="flt-contact-container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="scale-up" className="flt-contact-closing-card">
            <div className="flt-contact-badge flt-contact-closing-badge">
              <span className="flt-contact-badge-dot"></span>
              <span>Faithandlifetech Partnership</span>
            </div>

            <h2 className="flt-contact-closing-quote">
              Your ideas matter. Your business matters. Your growth matters.
            </h2>

            <p className="flt-contact-closing-invitation">
              Let&apos;s explore what we can achieve together.
            </p>

            <div className="flt-contact-closing-cta-row">
              <a href="#contact-form" className="flt-contact-closing-btn">
                <span>Start a Conversation</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="mailto:reachus@faithandlifetech.com"
                className="flt-contact-closing-ghost"
              >
                <Mail size={18} />
                <span>reachus@faithandlifetech.com</span>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}

export default Contact
