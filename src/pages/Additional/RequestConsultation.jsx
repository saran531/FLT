import { useState, useId, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
  Send,
  Globe,
  Bot,
  TrendingUp,
  Palette,
  Cpu,
  Cloud,
  GraduationCap,
  Layers,
  Search,
  MessageCircle,
  Lightbulb,
  FileCheck,
  Phone,
  Mail,
  Briefcase,
  Loader2,
} from 'lucide-react'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import DigitalBlueprintGrid from '../../components/effects/DigitalBlueprintGrid'
import TiltCard from '../../components/effects/TiltCard'
import ScrollReveal from '../../components/effects/ScrollReveal'
import CinematicDivider from '../../components/effects/CinematicDivider'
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
    return 'Please enter your contact number.'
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

function RequestConsultation() {
  const formId = useId()
  const dateInputRef = useRef(null)

  // Dynamic today string for min date (YYYY-MM-DD)
  const todayStr = new Date().toISOString().split('T')[0]

  // Form State for all 14 Fields
  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    designation: '',
    email: '',
    phone: '',
    businessType: '',
    industry: '',
    serviceCategory: '',
    currentChallenge: '',
    goalsOutcomes: '',
    preferredDate: '',
    preferredContactMethod: 'Email',
    additionalInfo: '',
    privacyConsent: false,
    hp_field: '',
  })

  // Validation, Touch & Submission States
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionNotice, setSubmissionNotice] = useState(null)

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    let val = type === 'checkbox' ? checked : value

    // Filter invalid characters immediately while typing or pasting full name
    if (name === 'fullName' && typeof val === 'string') {
      val = filterFullName(val)
    }

    // Enforce 250 characters limit on textareas
    if (
      ['currentChallenge', 'goalsOutcomes', 'additionalInfo'].includes(name) &&
      typeof val === 'string' &&
      val.length > 250
    ) {
      val = val.slice(0, 250)
    }

    setFormData((prev) => ({
      ...prev,
      [name]: val,
    }))

    // Clear error immediately when user begins correcting
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }))
    }
  }

  // Handle Field Blur for inline validation
  const handleBlur = (e) => {
    const { name } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    validateField(name, formData[name])
  }

  // Individual Field Validation Logic
  const validateField = (name, value) => {
    let error = null

    switch (name) {
      case 'fullName':
        error = validateFullName(value)
        break

      case 'businessName':
        if (!value || !value.trim()) {
          error = 'Please enter your business or organisation name.'
        }
        break

      case 'email': {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!value || !value.trim()) {
          error = 'Please enter your business email.'
        } else if (!emailRegex.test(value.trim())) {
          error = 'Please enter a valid business email address.'
        }
        break
      }

      case 'phone': {
        error = validatePhone(value)
        break
      }

      case 'businessType':
        if (!value) {
          error = 'Please select your business type.'
        }
        break

      case 'industry':
        if (!value) {
          error = 'Please select your industry.'
        }
        break

      case 'serviceCategory':
        if (!value) {
          error = 'Please select a service category.'
        }
        break

      case 'currentChallenge':
        if (!value || !value.trim()) {
          error = 'Please describe the current challenges your business is facing.'
        } else if (value.trim().length < 10) {
          error = 'Please provide at least 10 characters describing your challenge.'
        } else if (value.length > 250) {
          error = 'Challenge description must not exceed 250 characters.'
        }
        break

      case 'goalsOutcomes':
        if (!value || !value.trim()) {
          error = 'Please describe your goals and desired outcomes.'
        } else if (value.trim().length < 10) {
          error = 'Please provide at least 10 characters describing your goals.'
        } else if (value.length > 250) {
          error = 'Goals description must not exceed 250 characters.'
        }
        break

      case 'preferredDate':
        if (!value) {
          error = 'Please select a preferred consultation date.'
        } else if (value < todayStr) {
          error = 'Preferred date cannot be in the past.'
        }
        break

      case 'preferredContactMethod':
        if (!value) {
          error = 'Please choose a preferred contact method.'
        }
        break

      case 'additionalInfo':
        if (value && value.length > 250) {
          error = 'Additional information must not exceed 250 characters.'
        }
        break

      case 'privacyConsent':
        if (!value) {
          error = 'Consent to the Privacy Policy is required to proceed.'
        }
        break

      default:
        break
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }))

    return !error
  }

  // Full Form Validation
  const validateForm = () => {
    const newErrors = {}
    let isValid = true

    // 01. Full Name
    const nameErr = validateFullName(formData.fullName)
    if (nameErr) {
      newErrors.fullName = nameErr
      isValid = false
    }

    // 02. Business / Organisation Name
    if (!formData.businessName || !formData.businessName.trim()) {
      newErrors.businessName = 'Please enter your business or organisation name.'
      isValid = false
    }

    // 04. Business Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email || !formData.email.trim()) {
      newErrors.email = 'Please enter your business email.'
      isValid = false
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid business email address.'
      isValid = false
    }

    // 05. Contact Number
    const phoneErr = validatePhone(formData.phone)
    if (phoneErr) {
      newErrors.phone = phoneErr
      isValid = false
    }

    // 06. Business Type
    if (!formData.businessType) {
      newErrors.businessType = 'Please select your business type.'
      isValid = false
    }

    // 07. Industry
    if (!formData.industry) {
      newErrors.industry = 'Please select your industry.'
      isValid = false
    }

    // 08. Service Category
    if (!formData.serviceCategory) {
      newErrors.serviceCategory = 'Please select a service category.'
      isValid = false
    }

    // 09. Current Business Challenge
    if (!formData.currentChallenge || !formData.currentChallenge.trim()) {
      newErrors.currentChallenge = 'Please describe the current challenges your business is facing.'
      isValid = false
    } else if (formData.currentChallenge.trim().length < 10) {
      newErrors.currentChallenge = 'Please provide at least 10 characters describing your challenge.'
      isValid = false
    } else if (formData.currentChallenge.length > 250) {
      newErrors.currentChallenge = 'Challenge description must not exceed 250 characters.'
      isValid = false
    }

    // 10. Goals & Outcomes
    if (!formData.goalsOutcomes || !formData.goalsOutcomes.trim()) {
      newErrors.goalsOutcomes = 'Please describe your goals and desired outcomes.'
      isValid = false
    } else if (formData.goalsOutcomes.trim().length < 10) {
      newErrors.goalsOutcomes = 'Please provide at least 10 characters describing your goals.'
      isValid = false
    } else if (formData.goalsOutcomes.length > 250) {
      newErrors.goalsOutcomes = 'Goals description must not exceed 250 characters.'
      isValid = false
    }

    // 11. Preferred Consultation Date
    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Please select a preferred consultation date.'
      isValid = false
    } else if (formData.preferredDate < todayStr) {
      newErrors.preferredDate = 'Preferred date cannot be in the past.'
      isValid = false
    }

    // 12. Preferred Contact Method
    if (!formData.preferredContactMethod) {
      newErrors.preferredContactMethod = 'Please choose a preferred contact method.'
      isValid = false
    }

    // 13. Additional Info
    if (formData.additionalInfo && formData.additionalInfo.length > 250) {
      newErrors.additionalInfo = 'Additional information must not exceed 250 characters.'
      isValid = false
    }

    // 14. Privacy Consent
    if (!formData.privacyConsent) {
      newErrors.privacyConsent = 'Consent to the Privacy Policy is required to proceed.'
      isValid = false
    }

    setErrors(newErrors)

    // Mark all fields as touched
    setTouched({
      fullName: true,
      businessName: true,
      designation: true,
      email: true,
      phone: true,
      businessType: true,
      industry: true,
      serviceCategory: true,
      currentChallenge: true,
      goalsOutcomes: true,
      preferredDate: true,
      preferredContactMethod: true,
      additionalInfo: true,
      privacyConsent: true,
    })

    return isValid
  }

  // Handle Form Submission via Vercel Serverless Function (/api/send-consultation)
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isSubmitting) return

    if (!validateForm()) {
      // Smoothly scroll to first invalid field
      const firstErrorKey = Object.keys(errors)[0]
      if (firstErrorKey) {
        const el = document.getElementById(`${formId}-${firstErrorKey}`)
        if (el) el.focus()
      }
      return
    }

    setIsSubmitting(true)
    setSubmissionNotice(null)

    try {
      const response = await fetch('/api/send-consultation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSubmissionNotice({
          type: 'success',
          title: 'Consultation Request Transmitted to Mail Server',
          message:
            data.message ||
            'Email accepted by the sending mail server. Final recipient delivery has not been confirmed.',
        })

        // Clear the form fields only after successful delivery confirmation
        setFormData({
          fullName: '',
          businessName: '',
          designation: '',
          email: '',
          phone: '',
          businessType: '',
          industry: '',
          serviceCategory: '',
          currentChallenge: '',
          goalsOutcomes: '',
          preferredDate: '',
          preferredContactMethod: 'Email',
          additionalInfo: '',
          privacyConsent: false,
          hp_field: '',
        })
        setTouched({})
        setErrors({})
      } else {
        // Display meaningful error while preserving user's entered data
        const subject = encodeURIComponent(
          `[Consultation Request] ${formData.serviceCategory} - ${formData.businessName}`
        )
        const body = encodeURIComponent(
          `Dear Faithandlifetech Advisory Team,\n\n` +
          `I would like to request a consultation with the following requirement details:\n\n` +
          `• Full Name: ${formData.fullName}\n` +
          `• Organisation: ${formData.businessName}\n` +
          `• Designation: ${formData.designation || 'Not specified'}\n` +
          `• Business Email: ${formData.email}\n` +
          `• Contact Number: ${formData.phone}\n` +
          `• Business Type: ${formData.businessType}\n` +
          `• Industry: ${formData.industry}\n` +
          `• Service Category: ${formData.serviceCategory}\n` +
          `• Preferred Consultation Date: ${formData.preferredDate} (Subject to availability)\n` +
          `• Preferred Contact Method: ${formData.preferredContactMethod}\n\n` +
          `Current Business Challenge:\n${formData.currentChallenge}\n\n` +
          `Goals & Desired Outcomes:\n${formData.goalsOutcomes}\n\n` +
          `Additional Information:\n${formData.additionalInfo || 'None provided'}\n\n` +
          `I confirm consent to the Faithandlifetech Privacy Policy.`
        )

        setSubmissionNotice({
          type: 'error',
          title: 'Delivery Status Notice',
          message:
            data.error ||
            'Unable to transmit your consultation brief through the email gateway at this moment. Your entered details have been preserved. You can retry or send your brief directly using the options below.',
          mailtoUrl: `mailto:reachus@faithandlifetech.com?subject=${subject}&body=${body}`,
        })
      }
    } catch (err) {
      console.error('Consultation submission error:', err)
      const subject = encodeURIComponent(
        `[Consultation Request] ${formData.serviceCategory} - ${formData.businessName}`
      )
      const body = encodeURIComponent(
        `Dear Faithandlifetech Advisory Team,\n\nI would like to request a consultation with the following requirement details:\n\n` +
        `• Full Name: ${formData.fullName}\n` +
        `• Organisation: ${formData.businessName}\n` +
        `• Business Email: ${formData.email}\n` +
        `• Contact Number: ${formData.phone}\n` +
        `• Service Category: ${formData.serviceCategory}`
      )
      setSubmissionNotice({
        type: 'error',
        title: 'Connection Issue',
        message:
          'A network error occurred while transmitting your consultation brief. Your entered details have been preserved. You can retry or send directly via email client.',
        mailtoUrl: `mailto:reachus@faithandlifetech.com?subject=${subject}&body=${body}`,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  // 8 Consultation Topics Data
  const consultationTopics = [
    {
      id: 'web-app',
      title: 'Website and application development.',
      desc: 'Architecture, modern web frameworks, business portals, scalable web apps and mobile solutions.',
      icon: Globe,
    },
    {
      id: 'ai-adoption',
      title: 'AI adoption and business solutions.',
      desc: 'Practical AI workflows, intelligent automation, custom business assistants and decision-enablement.',
      icon: Bot,
    },
    {
      id: 'digital-marketing',
      title: 'Digital marketing and SEO.',
      desc: 'Search discovery, targeted visibility strategies, content optimisation and qualified enquiry generation.',
      icon: TrendingUp,
    },
    {
      id: 'branding-creative',
      title: 'Branding and creative requirements.',
      desc: 'Corporate identity, visual communication standards, brand guidelines and professional presentation assets.',
      icon: Palette,
    },
    {
      id: 'business-automation',
      title: 'Business automation and SOPs.',
      desc: 'Process analysis, repetitive task reduction, structured workflows and operational systems integration.',
      icon: Cpu,
    },
    {
      id: 'cloud-security',
      title: 'Cloud, professional email and security.',
      desc: 'Reliable workplace tools, business email environments, access management and endpoint data safety.',
      icon: Cloud,
    },
    {
      id: 'training-consulting',
      title: 'Training and business consulting.',
      desc: 'Corporate capability development, executive tech orientation and practical business enablement.',
      icon: GraduationCap,
    },
    {
      id: 'integrated-transformation',
      title: 'Integrated digital transformation requirements.',
      desc: 'End-to-end strategic alignment bringing technology, brand, automation and team readiness together.',
      icon: Layers,
    },
  ]

  // 4 Steps for "What Happens Next?"
  const processSteps = [
    {
      number: '01',
      title: 'We Understand',
      desc: 'We review the information provided in your enquiry.',
      icon: Search,
    },
    {
      number: '02',
      title: 'We Connect',
      desc: 'We contact you using the preferred communication method, subject to availability.',
      icon: MessageCircle,
    },
    {
      number: '03',
      title: 'We Explore',
      desc: 'We discuss your requirements and possible approaches.',
      icon: Lightbulb,
    },
    {
      number: '04',
      title: 'We Recommend',
      desc: 'Where appropriate, we outline a suitable solution and the next steps.',
      icon: FileCheck,
    },
  ]

  return (
    <div className="flt-rc-page">
      {/* Scoped CSS strictly constrained to RequestConsultation page */}
      <style>{`
        /* ==========================================================================
           Faithandlifetech - Request Consultation Stylesheet
           Theme: Orange (#FF6B00) + Golden Yellow (#FFC107) + Dark (#151515)
           ========================================================================== */

        .flt-rc-page {
          display: flex;
          flex-direction: column;
          width: 100%;
          overflow-x: hidden;
          background-color: var(--color-light-bg, #FFFDF8);
          color: var(--color-primary-text, #222222);
          font-family: var(--font-sans, inherit);
        }

        /* Centered Maximum-Width Container Matching Resources Page */
        .flt-rc-container {
          width: 100%;
          max-width: 1200px;
          margin-inline: auto;
          padding-inline: 44px;
        }

        @media (max-width: 992px) {
          .flt-rc-container {
            padding-inline: 30px;
          }
        }

        @media (max-width: 640px) {
          .flt-rc-container {
            padding-inline: 18px;
          }
        }

        /* Brand Typography & Badge Tokens */
        .flt-rc-badge {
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

        .flt-rc-badge--dark {
          background-color: rgba(255, 193, 7, 0.12);
          border-color: rgba(255, 193, 7, 0.35);
          color: #FFC107;
        }

        .flt-rc-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 60%, #FFC107 100%);
          box-shadow: 0 0 8px rgba(255, 107, 0, 0.6);
        }

        .flt-rc-highlight-orange {
          color: #FF6B00;
          font-weight: 700;
        }

        .flt-rc-highlight-yellow {
          color: #D69E00;
          font-weight: 700;
        }

        .flt-rc-gradient-text {
          background: linear-gradient(135deg, #FF6B00 0%, #FF8C00 50%, #FFC107 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline;
        }

        /* Buttons */
        .flt-rc-btn-primary {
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

        .flt-rc-btn-primary:hover {
          transform: translateY(-2px);
          filter: brightness(1.05);
          box-shadow: 0 10px 24px rgba(255, 107, 0, 0.38);
          color: #FFFFFF;
        }

        .flt-rc-btn-secondary {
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

        .flt-rc-btn-secondary:hover {
          background-color: #FFF9EC;
          border-color: #FF6B00;
          color: #FF6B00;
          transform: translateY(-2px);
        }

        /* ==========================================================================
           SECTION 01 – CONSULTATION HERO
           ========================================================================== */
        .flt-rc-hero {
          position: relative;
          padding-block: clamp(60px, 8vw, 100px);
          background: radial-gradient(circle at 86% 16%, rgba(255, 193, 7, 0.16) 0%, transparent 52%),
                      radial-gradient(circle at 10% 75%, rgba(255, 107, 0, 0.1) 0%, transparent 45%),
                      #FFFDF8;
          border-bottom: 1px solid #EFE5D5;
          overflow: hidden;
        }

        .flt-rc-hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.95fr;
          align-items: center;
          gap: clamp(36px, 5vw, 68px);
        }

        @media (max-width: 960px) {
          .flt-rc-hero-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
        }

        .flt-rc-hero-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .flt-rc-hero-headline {
          font-size: clamp(2.35rem, 4.2vw, 3.75rem);
          font-weight: 850;
          line-height: 1.16;
          letter-spacing: -0.035em;
          color: #222222;
        }

        .flt-rc-hero-lead {
          font-size: clamp(1.12rem, 1.35vw, 1.25rem);
          font-weight: 700;
          color: #222222;
          line-height: 1.6;
        }

        .flt-rc-hero-body {
          font-size: clamp(1rem, 1.2vw, 1.12rem);
          color: #555555;
          line-height: 1.78;
        }

        .flt-rc-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 10px;
        }

        /* Hero Consultation Visual Card */
        .flt-rc-hero-visual-card {
          position: relative;
          width: 100%;
          min-height: 420px;
          background: #FFFFFF;
          border-radius: 18px;
          border: 1px solid rgba(255, 193, 7, 0.35);
          box-shadow: 0 20px 48px rgba(255, 107, 0, 0.08), 0 4px 14px rgba(0, 0, 0, 0.03);
          padding: 30px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }

        .flt-rc-hero-visual-backdrop {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 40%, rgba(255, 243, 196, 0.6) 0%, transparent 68%);
          pointer-events: none;
        }

        .flt-rc-hero-node-center {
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
          animation: fltRcFloat 4s ease-in-out infinite;
        }

        @keyframes fltRcFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        .flt-rc-hero-pillars {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          position: relative;
          z-index: 2;
        }

        .flt-rc-hero-pill {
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

        .flt-rc-hero-pill:hover {
          transform: translateY(-2px);
          border-color: #FF6B00;
        }

        .flt-rc-hero-pill-icon {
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
           SECTION 02 – WHAT CAN WE DISCUSS?
           ========================================================================== */
        .flt-rc-discuss-section {
          position: relative;
          padding-block: clamp(56px, 7vw, 92px);
          background-color: #FFFDF8;
          border-bottom: 1px solid #EFE5D5;
        }

        .flt-rc-section-header {
          text-align: center;
          max-width: 820px;
          margin-inline: auto;
          margin-bottom: clamp(36px, 5vw, 56px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .flt-rc-section-title {
          font-size: clamp(2rem, 3.4vw, 2.75rem);
          font-weight: 850;
          line-height: 1.2;
          letter-spacing: -0.025em;
          color: #222222;
        }

        .flt-rc-section-desc {
          font-size: clamp(1rem, 1.25vw, 1.15rem);
          color: #666666;
          line-height: 1.7;
        }

        .flt-rc-topics-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        @media (max-width: 1040px) {
          .flt-rc-topics-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .flt-rc-topics-grid {
            grid-template-columns: 1fr;
          }
        }

        .flt-rc-topic-card {
          background: #FFFFFF;
          border: 1px solid #EFE5D5;
          border-radius: 14px;
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-shadow: 0 4px 16px rgba(21, 21, 21, 0.04);
          transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease, border-color 0.24s ease;
          position: relative;
        }

        .flt-rc-topic-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(255, 107, 0, 0.12);
          border-color: #FF8C00;
        }

        .flt-rc-topic-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .flt-rc-topic-icon-wrap {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          background: linear-gradient(135deg, rgba(255, 107, 0, 0.1) 0%, rgba(255, 193, 7, 0.2) 100%);
          border: 1px solid rgba(255, 107, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FF6B00;
        }

        .flt-rc-topic-num {
          font-family: var(--font-mono, monospace);
          font-size: 0.78rem;
          font-weight: 700;
          color: #8C4700;
          background-color: #FFF3C4;
          padding: 4px 10px;
          border-radius: 6px;
        }

        .flt-rc-topic-title {
          font-size: 1.05rem;
          font-weight: 750;
          color: #222222;
          line-height: 1.45;
        }

        .flt-rc-topic-desc {
          font-size: 0.88rem;
          color: #666666;
          line-height: 1.6;
          margin-top: auto;
        }

        /* ==========================================================================
           SECTION 03 – CONSULTATION FORM
           ========================================================================== */
        .flt-rc-form-section {
          position: relative;
          padding-block: clamp(60px, 8vw, 100px);
          background: linear-gradient(180deg, #FFFDF8 0%, #FFF9EC 100%);
          border-bottom: 1px solid #EFE5D5;
        }

        .flt-rc-form-card {
          max-width: 920px;
          margin-inline: auto;
          background: #FFFFFF;
          border-radius: 20px;
          border: 1px solid #EFE5D5;
          box-shadow: 0 16px 44px rgba(21, 21, 21, 0.06), 0 4px 16px rgba(255, 107, 0, 0.05);
          padding: clamp(28px, 4.5vw, 54px);
        }

        .flt-rc-form-notice {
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

        .flt-rc-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
        }

        @media (max-width: 768px) {
          .flt-rc-form-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }
        }

        .flt-rc-field-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .flt-rc-field-group--full {
          grid-column: 1 / -1;
        }

        .flt-rc-label {
          font-size: 0.92rem;
          font-weight: 700;
          color: #222222;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .flt-rc-req-mark {
          color: #FF6B00;
          margin-left: 3px;
        }

        .flt-rc-opt-text {
          font-size: 0.8rem;
          font-weight: 500;
          color: #888888;
        }

        .flt-rc-input,
        .flt-rc-select,
        .flt-rc-textarea {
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

        .flt-rc-input:focus,
        .flt-rc-select:focus,
        .flt-rc-textarea:focus {
          border-color: #FF6B00;
          box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.16);
          background-color: #FFFDF8;
        }

        .flt-rc-input--error,
        .flt-rc-select--error,
        .flt-rc-textarea--error {
          border-color: #E53935 !important;
          background-color: #FFFBFB;
        }

        .flt-rc-input--error:focus,
        .flt-rc-select--error:focus,
        .flt-rc-textarea--error:focus {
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

        .flt-rc-error-msg {
          font-size: 0.82rem;
          color: #D32F2F;
          display: flex;
          align-items: center;
          gap: 5px;
          font-weight: 600;
        }

        .flt-rc-textarea {
          resize: vertical;
          min-height: 110px;
          line-height: 1.6;
        }

        /* Preferred Contact Method Radio Group */
        .flt-rc-radios {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        @media (max-width: 520px) {
          .flt-rc-radios {
            grid-template-columns: 1fr;
          }
        }

        .flt-rc-radio-card {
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

        .flt-rc-radio-card:hover {
          border-color: #FF8C00;
          background: #FFFDF8;
        }

        .flt-rc-radio-card--active {
          border-color: #FF6B00;
          background: #FFF9EC;
          color: #8C4700;
          font-weight: 700;
        }

        .flt-rc-radio-card input {
          accent-color: #FF6B00;
          width: 16px;
          height: 16px;
        }

        /* Date Subtext */
        .flt-rc-subtext {
          font-size: 0.8rem;
          color: #777777;
          margin-top: 4px;
        }

        /* Privacy Checkbox */
        .flt-rc-checkbox-wrap {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-top: 6px;
        }

        .flt-rc-checkbox-wrap input[type="checkbox"] {
          width: 19px;
          height: 19px;
          accent-color: #FF6B00;
          margin-top: 2px;
          cursor: pointer;
          flex-shrink: 0;
        }

        .flt-rc-checkbox-label {
          font-size: 0.89rem;
          color: #555555;
          line-height: 1.55;
          cursor: pointer;
        }

        .flt-rc-policy-link {
          color: #FF6B00;
          font-weight: 700;
          text-decoration: underline;
          text-underline-offset: 3px;
        }

        .flt-rc-policy-link:hover {
          color: #FF8C00;
        }

        /* Submit Area */
        .flt-rc-submit-area {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 10px;
        }

        .flt-rc-submit-btn {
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

        .flt-rc-submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          filter: brightness(1.05);
          box-shadow: 0 12px 30px rgba(255, 107, 0, 0.4);
        }

        .flt-rc-submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .flt-rc-submit-btn:focus-visible {
          outline: 3px solid #FF6B00;
          outline-offset: 2px;
        }

        /* Post-Validation Transparent Notice Box */
        .flt-rc-handoff-banner {
          margin-top: 24px;
          padding: 24px;
          border-radius: 12px;
          background: #FFF9EC;
          border: 1.5px solid #FFC107;
          display: flex;
          flex-direction: column;
          gap: 16px;
          animation: fltRcSlideIn 0.3s ease;
        }

        @keyframes fltRcSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .flt-rc-handoff-title {
          font-size: 1.05rem;
          font-weight: 800;
          color: #8C4700;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .flt-rc-handoff-text {
          font-size: 0.92rem;
          color: #444444;
          line-height: 1.65;
        }

        .flt-rc-handoff-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
        }

        /* ==========================================================================
           SECTION 04 – WHAT HAPPENS NEXT?
           ========================================================================== */
        .flt-rc-next-section {
          position: relative;
          padding-block: clamp(60px, 8vw, 96px);
          background-color: #FFFDF8;
          border-bottom: 1px solid #EFE5D5;
        }

        .flt-rc-timeline {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          position: relative;
          margin-top: 36px;
        }

        @media (max-width: 960px) {
          .flt-rc-timeline {
            grid-template-columns: repeat(2, 1fr);
            gap: 28px;
          }
        }

        @media (max-width: 580px) {
          .flt-rc-timeline {
            grid-template-columns: 1fr;
            gap: 24px;
          }
        }

        .flt-rc-step-card {
          background: #FFFFFF;
          border: 1px solid #EFE5D5;
          border-radius: 14px;
          padding: 26px 20px;
          display: flex;
          flex-direction: column;
          gap: 14px;
          box-shadow: 0 4px 16px rgba(21, 21, 21, 0.04);
          position: relative;
          transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.24s ease;
        }

        .flt-rc-step-card:hover {
          transform: translateY(-4px);
          border-color: #FF8C00;
        }

        .flt-rc-step-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .flt-rc-step-num {
          font-family: var(--font-mono, monospace);
          font-size: 1.35rem;
          font-weight: 850;
          color: #FF6B00;
          letter-spacing: -0.02em;
        }

        .flt-rc-step-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          background: #FFF3C4;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #8C4700;
        }

        .flt-rc-step-title {
          font-size: 1.15rem;
          font-weight: 800;
          color: #222222;
        }

        .flt-rc-step-desc {
          font-size: 0.9rem;
          color: #666666;
          line-height: 1.6;
        }

        /* ==========================================================================
           SECTION 05 – REASSURANCE
           ========================================================================== */
        .flt-rc-reassurance-section {
          position: relative;
          padding-block: clamp(68px, 9vw, 110px);
          background: radial-gradient(circle at 50% 25%, rgba(255, 193, 7, 0.18) 0%, transparent 65%),
                      radial-gradient(circle at 12% 80%, rgba(255, 107, 0, 0.12) 0%, transparent 45%),
                      #151515;
          color: #FFFFFF;
          overflow: hidden;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .flt-rc-reassurance-card {
          text-align: center;
          max-width: 860px;
          margin-inline: auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 22px;
          position: relative;
          z-index: 2;
        }

        .flt-rc-reassurance-title {
          font-size: clamp(2rem, 3.8vw, 3.2rem);
          font-weight: 850;
          line-height: 1.22;
          letter-spacing: -0.025em;
          color: #FFFFFF;
        }

        .flt-rc-reassurance-text {
          font-size: clamp(1.05rem, 1.4vw, 1.25rem);
          color: #FFE5A3;
          line-height: 1.7;
          max-width: 760px;
        }

        .flt-rc-reassurance-cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          justify-content: center;
          margin-top: 14px;
        }

        .flt-rc-ghost-btn {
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

        .flt-rc-ghost-btn:hover {
          background: rgba(255, 255, 255, 0.16);
          border-color: #FFC107;
          color: #FFC107;
          transform: translateY(-2px);
        }

        @media (prefers-reduced-motion: reduce) {
          .flt-rc-hero-node-center {
            animation: none;
          }
          .flt-rc-topic-card,
          .flt-rc-step-card,
          .flt-rc-btn-primary,
          .flt-rc-btn-secondary,
          .flt-rc-submit-btn,
          .flt-rc-ghost-btn {
            transition: none !important;
          }
        }
      `}</style>

      {/* =====================================================================
          SECTION 01 – CONSULTATION HERO (Digital Universe Experience)
          ===================================================================== */}
      <section className="flt-rc-hero" aria-label="Consultation Hero" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="subtle" nodeCount={32} />
        <div className="flt-rc-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-rc-hero-grid">
            {/* Left: Content */}
            <ScrollReveal animation="fade-up" className="flt-rc-hero-content">
              <div className="flt-rc-badge">
                <span className="flt-rc-badge-dot"></span>
                <span>Strategic Business &amp; Technology Consultation</span>
              </div>

              <h1 className="flt-rc-hero-headline">
                Let&apos;s Understand Your Vision and{' '}
                <span className="flt-rc-gradient-text">Build the Right Solution.</span>
              </h1>

              <p className="flt-rc-hero-lead">
                Every business challenge has a story behind it.{' '}
                <span className="flt-rc-highlight-orange">
                  Before recommending a solution, we want to understand yours.
                </span>
              </p>

              <p className="flt-rc-hero-body">
                Request a consultation with Faithandlifetech to discuss your objectives, explore
                opportunities and identify technology and business solutions that may help you move
                forward.
              </p>

              <div className="flt-rc-hero-actions">
                <a href="#consultation-form" className="flt-rc-btn-primary">
                  <span>Request a Consultation</span>
                  <ArrowRight size={18} />
                </a>
                <a href="#consultation-topics" className="flt-rc-btn-secondary">
                  <span>What Can We Discuss?</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Right: Business Consultation Visual */}
            <ScrollReveal animation="scale-up" delay={150}>
              <TiltCard perspective={1200}>
                <div className="flt-rc-hero-visual-card">
                  <div className="flt-rc-hero-visual-backdrop"></div>

                  {/* Card Header Status */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      zIndex: 2,
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: '#8C4700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                      }}
                    >
                      Faithandlifetech Advisory
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.75rem',
                        color: '#FF6B00',
                        fontWeight: 700,
                      }}
                    >
                      <Sparkles size={14} /> Comprehensive Scoping
                    </span>
                  </div>

                  {/* Central Floating Hub */}
                  <div className="flt-rc-hero-node-center">
                    <Briefcase size={32} />
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        letterSpacing: '0.08em',
                        marginTop: '6px',
                      }}
                    >
                      SOLUTIONS
                    </span>
                  </div>

                  {/* Consultation Focus Pillars */}
                  <div className="flt-rc-hero-pillars">
                    <div className="flt-rc-hero-pill">
                      <div className="flt-rc-hero-pill-icon">
                        <Lightbulb size={16} />
                      </div>
                      <span>Business Strategy</span>
                    </div>
                    <div className="flt-rc-hero-pill">
                      <div className="flt-rc-hero-pill-icon">
                        <Cpu size={16} />
                      </div>
                      <span>Practical Tech &amp; AI</span>
                    </div>
                    <div className="flt-rc-hero-pill">
                      <div className="flt-rc-hero-pill-icon">
                        <Layers size={16} />
                      </div>
                      <span>Process Automation</span>
                    </div>
                    <div className="flt-rc-hero-pill">
                      <div className="flt-rc-hero-pill-icon">
                        <TrendingUp size={16} />
                      </div>
                      <span>Scalable Growth</span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="CONSULTATION DOMAINS &amp; SCOPE" />

      {/* =====================================================================
          SECTION 02 – WHAT CAN WE DISCUSS?
          ===================================================================== */}
      <section
        id="consultation-topics"
        className="flt-rc-discuss-section"
        aria-label="What Can We Discuss?"
        style={{ position: 'relative' }}
      >
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // ADVISORY.SCOPE" />
        <div className="flt-rc-container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-rc-section-header">
              <div className="flt-rc-badge">
                <span className="flt-rc-badge-dot"></span>
                <span>Scope of Consultation</span>
              </div>
              <h2 className="flt-rc-section-title">
                What Can We <span className="flt-rc-gradient-text">Discuss?</span>
              </h2>
              <p className="flt-rc-section-desc">
                Explore key areas of digital and business capability where Faithandlifetech provides
                practical guidance, architectural planning and technical implementation.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-rc-topics-grid">
            {consultationTopics.map((topic, idx) => {
              const IconComp = topic.icon
              const numStr = `0${idx + 1}`
              return (
                <TiltCard key={topic.id} delay={idx * 40}>
                  <div className="flt-rc-topic-card" style={{ height: '100%' }}>
                    <div className="flt-rc-topic-top">
                      <div className="flt-rc-topic-icon-wrap" aria-hidden="true">
                        <IconComp size={24} />
                      </div>
                      <span className="flt-rc-topic-num">{numStr}</span>
                    </div>
                    <h3 className="flt-rc-topic-title">{topic.title}</h3>
                    <p className="flt-rc-topic-desc">{topic.desc}</p>
                  </div>
                </TiltCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="gradient" tag="REQUIREMENTS INTAKE &amp; SCOPING BRIEF" />

      {/* =====================================================================
          SECTION 03 – CONSULTATION FORM
          ===================================================================== */}
      <section
        id="consultation-form"
        className="flt-rc-form-section"
        aria-label="Consultation Form"
        style={{ position: 'relative' }}
      >
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // SCOPING.FORM" />
        <div className="flt-rc-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-rc-section-header">
            <div className="flt-rc-badge">
              <span className="flt-rc-badge-dot"></span>
              <span>Consultation Scoping Brief</span>
            </div>
            <h2 className="flt-rc-section-title">
              Tell Us About Your <span className="flt-rc-gradient-text">Requirements.</span>
            </h2>
            <p className="flt-rc-section-desc">
              Share details about your organisation, current challenges and desired outcomes so our
              team can review your context ahead of the discussion.
            </p>
          </div>

          <div className="flt-rc-form-card">
            {/* Status Notice about Backend Gateway Integration */}
            <div className="flt-rc-form-notice" role="status">
              <AlertCircle size={22} color="#FF6B00" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Advisory Desk Notice:</strong> Full client-side validation is active. To discuss
                urgent requirements immediately, you can also write directly to{' '}
                <a
                  href="mailto:reachus@faithandlifetech.com"
                  className="flt-rc-policy-link"
                >
                  reachus@faithandlifetech.com
                </a>{' '}
                or call{' '}
                <a href="tel:+917530064066" className="flt-rc-policy-link">
                  +91 75300 64066
                </a>
                .
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="flt-rc-form-grid">
                {/* 01. Full Name */}
                <div className="flt-rc-field-group">
                  <label htmlFor={`${formId}-fullName`} className="flt-rc-label">
                    <span>
                      Full Name<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    id={`${formId}-fullName`}
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    onKeyDown={handleNameKeyDown}
                    onPaste={(e) => {
                      e.preventDefault()
                      const pasted = e.clipboardData?.getData('text') || ''
                      const sanitized = filterFullName(pasted)
                      const start = e.target.selectionStart ?? formData.fullName.length
                      const end = e.target.selectionEnd ?? formData.fullName.length
                      const nextVal = (
                        formData.fullName.slice(0, start) +
                        sanitized +
                        formData.fullName.slice(end)
                      )
                      setFormData((prev) => ({ ...prev, fullName: nextVal }))
                      if (touched.fullName) {
                        setErrors((prev) => ({
                          ...prev,
                          fullName: validateFullName(nextVal),
                        }))
                      }
                    }}
                    onBlur={handleBlur}
                    placeholder="Enter your full name"
                    className={`flt-rc-input ${touched.fullName && errors.fullName ? 'flt-rc-input--error' : ''
                      }`}
                    aria-required="true"
                    aria-invalid={touched.fullName && Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? `${formId}-fullName-error` : undefined}
                  />
                  {touched.fullName && errors.fullName && (
                    <span id={`${formId}-fullName-error`} className="flt-rc-error-msg">
                      <AlertCircle size={14} /> {errors.fullName}
                    </span>
                  )}
                </div>

                {/* 02. Business / Organisation Name */}
                <div className="flt-rc-field-group">
                  <label htmlFor={`${formId}-businessName`} className="flt-rc-label">
                    <span>
                      Business / Organisation Name<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <input
                    type="text"
                    id={`${formId}-businessName`}
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Company, Startup or Practice name"
                    className={`flt-rc-input ${touched.businessName && errors.businessName ? 'flt-rc-input--error' : ''
                      }`}
                    aria-required="true"
                    aria-invalid={touched.businessName && Boolean(errors.businessName)}
                    aria-describedby={errors.businessName ? `${formId}-businessName-error` : undefined}
                  />
                  {touched.businessName && errors.businessName && (
                    <span id={`${formId}-businessName-error`} className="flt-rc-error-msg">
                      <AlertCircle size={14} /> {errors.businessName}
                    </span>
                  )}
                </div>

                {/* 03. Designation */}
                <div className="flt-rc-field-group">
                  <label htmlFor={`${formId}-designation`} className="flt-rc-label">
                    <span>Designation</span>
                    <span className="flt-rc-opt-text">Optional</span>
                  </label>
                  <input
                    type="text"
                    id={`${formId}-designation`}
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g. Founder, CEO, Director, IT Head"
                    className="flt-rc-input"
                  />
                </div>

                {/* 04. Business Email */}
                <div className="flt-rc-field-group">
                  <label htmlFor={`${formId}-email`} className="flt-rc-label">
                    <span>
                      Business Email<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <input
                    type="email"
                    id={`${formId}-email`}
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="name@company.com"
                    className={`flt-rc-input ${touched.email && errors.email ? 'flt-rc-input--error' : ''
                      }`}
                    aria-required="true"
                    aria-invalid={touched.email && Boolean(errors.email)}
                    aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                  />
                  {touched.email && errors.email && (
                    <span id={`${formId}-email-error`} className="flt-rc-error-msg">
                      <AlertCircle size={14} /> {errors.email}
                    </span>
                  )}
                </div>

                {/* 05. Contact Number */}
                <div className="flt-rc-field-group">
                  <label htmlFor={`${formId}-phone`} className="flt-rc-label">
                    <span>
                      Contact Number<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <CountryPhoneInput
                    id={`${formId}-phone`}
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
                    ariaDescribedBy={errors.phone ? `${formId}-phone-error` : undefined}
                  />
                  {touched.phone && errors.phone && (
                    <span id={`${formId}-phone-error`} className="flt-rc-error-msg" style={{ marginTop: '5px' }}>
                      <AlertCircle size={14} /> {errors.phone}
                    </span>
                  )}
                </div>

                {/* 06. Business Type */}
                <div className="flt-rc-field-group">
                  <label htmlFor={`${formId}-businessType`} className="flt-rc-label">
                    <span>
                      Business Type<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <select
                    id={`${formId}-businessType`}
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`flt-rc-select ${touched.businessType && errors.businessType ? 'flt-rc-select--error' : ''
                      }`}
                    aria-required="true"
                    aria-invalid={touched.businessType && Boolean(errors.businessType)}
                    aria-describedby={errors.businessType ? `${formId}-businessType-error` : undefined}
                  >
                    <option value="">Select your business type...</option>
                    <option value="Startup">Startup</option>
                    <option value="Small Business">Small Business</option>
                    <option value="Medium Business">Medium Business</option>
                    <option value="Enterprise">Enterprise</option>
                    <option value="Professional / Consultant">Professional / Consultant</option>
                    <option value="Educational Institution">Educational Institution</option>
                    <option value="Other">Other</option>
                  </select>
                  {touched.businessType && errors.businessType && (
                    <span id={`${formId}-businessType-error`} className="flt-rc-error-msg">
                      <AlertCircle size={14} /> {errors.businessType}
                    </span>
                  )}
                </div>

                {/* 07. Industry */}
                <div className="flt-rc-field-group">
                  <label htmlFor={`${formId}-industry`} className="flt-rc-label">
                    <span>
                      Industry<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <select
                    id={`${formId}-industry`}
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`flt-rc-select ${touched.industry && errors.industry ? 'flt-rc-select--error' : ''
                      }`}
                    aria-required="true"
                    aria-invalid={touched.industry && Boolean(errors.industry)}
                    aria-describedby={errors.industry ? `${formId}-industry-error` : undefined}
                  >
                    <option value="">Select your industry...</option>
                    <option value="Technology / IT">Technology / IT</option>
                    <option value="Education">Education</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Retail / E-commerce">Retail / E-commerce</option>
                    <option value="Manufacturing">Manufacturing</option>
                    <option value="Professional Services">Professional Services</option>
                    <option value="Agriculture / Food Processing">
                      Agriculture / Food Processing
                    </option>
                    <option value="Other">Other</option>
                  </select>
                  {touched.industry && errors.industry && (
                    <span id={`${formId}-industry-error`} className="flt-rc-error-msg">
                      <AlertCircle size={14} /> {errors.industry}
                    </span>
                  )}
                </div>

                {/* 08. Service Category */}
                <div className="flt-rc-field-group">
                  <label htmlFor={`${formId}-serviceCategory`} className="flt-rc-label">
                    <span>
                      Service Category<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <select
                    id={`${formId}-serviceCategory`}
                    name="serviceCategory"
                    value={formData.serviceCategory}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`flt-rc-select ${touched.serviceCategory && errors.serviceCategory
                        ? 'flt-rc-select--error'
                        : ''
                      }`}
                    aria-required="true"
                    aria-invalid={touched.serviceCategory && Boolean(errors.serviceCategory)}
                    aria-describedby={
                      errors.serviceCategory ? `${formId}-serviceCategory-error` : undefined
                    }
                  >
                    <option value="">Select primary service category...</option>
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
                    <option value="Integrated Digital Transformation">
                      Integrated Digital Transformation
                    </option>
                    <option value="Other">Other</option>
                  </select>
                  {touched.serviceCategory && errors.serviceCategory && (
                    <span id={`${formId}-serviceCategory-error`} className="flt-rc-error-msg">
                      <AlertCircle size={14} /> {errors.serviceCategory}
                    </span>
                  )}
                </div>

                {/* 09. Current Business Challenge */}
                <div className="flt-rc-field-group flt-rc-field-group--full">
                  <label htmlFor={`${formId}-currentChallenge`} className="flt-rc-label">
                    <span>
                      Current Business Challenge<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <textarea
                    id={`${formId}-currentChallenge`}
                    name="currentChallenge"
                    maxLength={250}
                    value={formData.currentChallenge}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Describe the current challenges your business is facing."
                    className={`flt-rc-textarea ${touched.currentChallenge && errors.currentChallenge
                        ? 'flt-rc-textarea--error'
                        : ''
                      }`}
                    aria-required="true"
                    aria-invalid={
                      touched.currentChallenge && Boolean(errors.currentChallenge)
                    }
                    aria-describedby={
                      errors.currentChallenge ? `${formId}-currentChallenge-error` : undefined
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
                        color: (formData.currentChallenge?.length || 0) >= 250 ? '#D32F2F' : '#777777',
                        fontWeight: (formData.currentChallenge?.length || 0) >= 250 ? 700 : 500,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {formData.currentChallenge?.length || 0} / 250 characters
                    </span>
                  </div>
                  {touched.currentChallenge && errors.currentChallenge && (
                    <span id={`${formId}-currentChallenge-error`} className="flt-rc-error-msg" style={{ marginTop: '4px' }}>
                      <AlertCircle size={14} /> {errors.currentChallenge}
                    </span>
                  )}
                </div>

                {/* 10. What Would You Like to Achieve? */}
                <div className="flt-rc-field-group flt-rc-field-group--full">
                  <label htmlFor={`${formId}-goalsOutcomes`} className="flt-rc-label">
                    <span>
                      What Would You Like to Achieve?<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <textarea
                    id={`${formId}-goalsOutcomes`}
                    name="goalsOutcomes"
                    maxLength={250}
                    value={formData.goalsOutcomes}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell us about your goals and the outcomes you are looking for."
                    className={`flt-rc-textarea ${touched.goalsOutcomes && errors.goalsOutcomes ? 'flt-rc-textarea--error' : ''
                      }`}
                    aria-required="true"
                    aria-invalid={touched.goalsOutcomes && Boolean(errors.goalsOutcomes)}
                    aria-describedby={
                      errors.goalsOutcomes ? `${formId}-goalsOutcomes-error` : undefined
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
                        color: (formData.goalsOutcomes?.length || 0) >= 250 ? '#D32F2F' : '#777777',
                        fontWeight: (formData.goalsOutcomes?.length || 0) >= 250 ? 700 : 500,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {formData.goalsOutcomes?.length || 0} / 250 characters
                    </span>
                  </div>
                  {touched.goalsOutcomes && errors.goalsOutcomes && (
                    <span id={`${formId}-goalsOutcomes-error`} className="flt-rc-error-msg" style={{ marginTop: '4px' }}>
                      <AlertCircle size={14} /> {errors.goalsOutcomes}
                    </span>
                  )}
                </div>

                {/* 11. Preferred Consultation Date */}
                <div className="flt-rc-field-group">
                  <label htmlFor={`${formId}-preferredDate`} className="flt-rc-label">
                    <span>
                      Preferred Consultation Date<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <div
                    onClick={() => {
                      try {
                        dateInputRef.current?.showPicker?.()
                      } catch {
                        dateInputRef.current?.focus()
                      }
                    }}
                    style={{ position: 'relative', cursor: 'pointer' }}
                  >
                    <input
                      ref={dateInputRef}
                      type="date"
                      id={`${formId}-preferredDate`}
                      name="preferredDate"
                      min={todayStr}
                      value={formData.preferredDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      onClick={(e) => {
                        try {
                          e.target.showPicker?.()
                        } catch {}
                      }}
                      className={`flt-rc-input ${touched.preferredDate && errors.preferredDate ? 'flt-rc-input--error' : ''
                        }`}
                      style={{ cursor: 'pointer', width: '100%' }}
                      aria-required="true"
                      aria-invalid={touched.preferredDate && Boolean(errors.preferredDate)}
                      aria-describedby={
                        errors.preferredDate ? `${formId}-preferredDate-error` : undefined
                      }
                    />
                  </div>
                  <span className="flt-rc-subtext">
                    *Note: Dates are subject to calendar availability and do not constitute an
                    instant confirmed booking.
                  </span>
                  {touched.preferredDate && errors.preferredDate && (
                    <span id={`${formId}-preferredDate-error`} className="flt-rc-error-msg">
                      <AlertCircle size={14} /> {errors.preferredDate}
                    </span>
                  )}
                </div>

                {/* 12. Preferred Contact Method */}
                <div className="flt-rc-field-group">
                  <label className="flt-rc-label">
                    <span>
                      Preferred Contact Method<span className="flt-rc-req-mark">*</span>
                    </span>
                  </label>
                  <div
                    className="flt-rc-radios"
                    role="radiogroup"
                    aria-label="Preferred Contact Method"
                  >
                    {['Email', 'Phone', 'WhatsApp'].map((method) => (
                      <label
                        key={method}
                        className={`flt-rc-radio-card ${formData.preferredContactMethod === method
                            ? 'flt-rc-radio-card--active'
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

                {/* 13. Additional Information */}
                <div className="flt-rc-field-group flt-rc-field-group--full">
                  <label htmlFor={`${formId}-additionalInfo`} className="flt-rc-label">
                    <span>Additional Information</span>
                    <span className="flt-rc-opt-text">Optional</span>
                  </label>
                  <textarea
                    id={`${formId}-additionalInfo`}
                    name="additionalInfo"
                    maxLength={250}
                    value={formData.additionalInfo}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Share any additional details that may help us understand your requirements."
                    className="flt-rc-textarea"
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
                        color: (formData.additionalInfo?.length || 0) >= 250 ? '#D32F2F' : '#777777',
                        fontWeight: (formData.additionalInfo?.length || 0) >= 250 ? 700 : 500,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {formData.additionalInfo?.length || 0} / 250 characters
                    </span>
                  </div>
                </div>

                {/* 14. Privacy Consent */}
                <div className="flt-rc-field-group flt-rc-field-group--full">
                  <div className="flt-rc-checkbox-wrap">
                    <input
                      type="checkbox"
                      id={`${formId}-privacyConsent`}
                      name="privacyConsent"
                      checked={formData.privacyConsent}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={touched.privacyConsent && Boolean(errors.privacyConsent)}
                    />
                    <label htmlFor={`${formId}-privacyConsent`} className="flt-rc-checkbox-label">
                      I have read and consent to the{' '}
                      <Link to="/privacy-policy" className="flt-rc-policy-link">
                        Privacy Policy
                      </Link>
                      . I agree to Faithandlifetech processing my business and contact information in
                      accordance with official data protection guidelines.
                      <span className="flt-rc-req-mark">*</span>
                    </label>
                  </div>
                  {touched.privacyConsent && errors.privacyConsent && (
                    <span className="flt-rc-error-msg">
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
              <div className="flt-rc-submit-area">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flt-rc-submit-btn"
                  style={{ opacity: isSubmitting ? 0.8 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                >
                  <span>
                    {isSubmitting ? 'Transmitting Consultation Request...' : 'Request My Consultation'}
                  </span>
                  {isSubmitting ? (
                    <Loader2 size={18} className="flt-spinner" />
                  ) : (
                    <Send size={18} />
                  )}
                </button>
              </div>
            </form>

            {/* Email Notification Status Banner */}
            {submissionNotice && (
              <div
                className={`flt-rc-handoff-banner ${submissionNotice.type}`}
                role="alert"
                style={{
                  borderLeftColor: submissionNotice.type === 'success' ? '#2E7D32' : '#D32F2F',
                  backgroundColor: submissionNotice.type === 'success' ? '#F1F8E9' : '#FFF5F5',
                }}
              >
                <div className="flt-rc-handoff-title">
                  {submissionNotice.type === 'success' ? (
                    <CheckCircle2 size={22} color="#2E7D32" />
                  ) : (
                    <AlertCircle size={22} color="#D32F2F" />
                  )}
                  <span style={{ color: submissionNotice.type === 'success' ? '#1B5E20' : '#B71C1C' }}>
                    {submissionNotice.title}
                  </span>
                </div>
                <p className="flt-rc-handoff-text" style={{ color: '#333333' }}>
                  {submissionNotice.message}
                </p>

                {submissionNotice.type === 'error' && submissionNotice.mailtoUrl && (
                  <div className="flt-rc-handoff-actions">
                    <a
                      href={submissionNotice.mailtoUrl}
                      className="flt-rc-btn-primary"
                    >
                      <Mail size={16} />
                      <span>Open Email Client with Pre-filled Brief</span>
                    </a>
                    <a href="tel:+917530064066" className="flt-rc-btn-secondary">
                      <Phone size={16} />
                      <span>Call Advisory Desk (+91 75300 64066)</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmissionNotice(null)}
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

                {submissionNotice.type === 'success' && (
                  <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="button"
                      onClick={() => setSubmissionNotice(null)}
                      className="flt-rc-btn-secondary"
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
      <CinematicDivider type="glow-line" tag="CONSULTATION WORKFLOW &amp; ONBOARDING" />

      {/* =====================================================================
          SECTION 04 – WHAT HAPPENS NEXT?
          ===================================================================== */}
      <section className="flt-rc-next-section" aria-label="What Happens Next?" style={{ position: 'relative' }}>
        <DigitalBlueprintGrid variant="light" codeStamp="SYS.FLT // ONBOARDING.04" />
        <div className="flt-rc-container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-rc-section-header">
              <div className="flt-rc-badge">
                <span className="flt-rc-badge-dot"></span>
                <span>Our Structured Process</span>
              </div>
              <h2 className="flt-rc-section-title">
                What Happens <span className="flt-rc-gradient-text">Next?</span>
              </h2>
              <p className="flt-rc-section-desc">
                We approach every engagement with clarity, rigorous analysis and respectful communication.
                Here is how we transition from your enquiry into an actionable conversation.
              </p>
            </div>
          </ScrollReveal>

          <div className="flt-rc-timeline">
            {processSteps.map((step, pIdx) => {
              const IconComponent = step.icon
              return (
                <TiltCard key={step.number} delay={pIdx * 50}>
                  <div className="flt-rc-step-card" style={{ height: '100%' }}>
                    <div className="flt-rc-step-top">
                      <span className="flt-rc-step-num">{step.number}</span>
                      <div className="flt-rc-step-icon" aria-hidden="true">
                        <IconComponent size={22} />
                      </div>
                    </div>
                    <h3 className="flt-rc-step-title">{step.title}</h3>
                    <p className="flt-rc-step-desc">{step.desc}</p>
                  </div>
                </TiltCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cinematic Transition */}
      <CinematicDivider type="beam" tag="OBJECTIVE ADVISORY &amp; PARTNERSHIP" />

      {/* =====================================================================
          SECTION 05 – REASSURANCE
          ===================================================================== */}
      <section className="flt-rc-reassurance-section" aria-label="Reassurance" style={{ position: 'relative', overflow: 'hidden' }}>
        <DigitalUniverseBackground variant="hero" nodeCount={28} />
        <div className="flt-rc-container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="scale-up" className="flt-rc-reassurance-card">
            <div className="flt-rc-badge flt-rc-badge--dark">
              <span className="flt-rc-badge-dot"></span>
              <span>No Pressure • Objective Advisory</span>
            </div>

            <h2 className="flt-rc-reassurance-title">
              The Right Solution Starts with the{' '}
              <span className="flt-rc-gradient-text">Right Conversation.</span>
            </h2>

            <p className="flt-rc-reassurance-text">
              There is no need to have every detail figured out before contacting us. Share what you
              have in mind, and let&apos;s explore the possibilities together.
            </p>

            <div className="flt-rc-reassurance-cta-row">
              <a href="#consultation-form" className="flt-rc-btn-primary">
                <span>Request Your Consultation</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="mailto:reachus@faithandlifetech.com"
                className="flt-rc-ghost-btn"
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

export default RequestConsultation
