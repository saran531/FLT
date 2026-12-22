import { useState, useId, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  CheckCircle2,
  AlertCircle,
  ArrowRight,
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
  Loader2,
} from 'lucide-react'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import TiltCard from '../../components/effects/TiltCard'
import ScrollReveal from '../../components/effects/ScrollReveal'
import Breadcrumb from '../../components/common/Breadcrumb'
import CountryPhoneInput from '../../components/common/CountryPhoneInput'
import { ContactWaveOverlay } from '../../components/contact/ContactIllustrations'
import { RcFormClipboardIllus } from '../../components/contact/ConsultationIllustrations'
import rcHeroConsultImg from '../../assets/contact/rc-hero-consultation.webp'
import rcClosingCommsImg from '../../assets/contact/rc-closing-conversation.webp'
import '../../styles/requestConsultationRedesign.css'

// Filter Full Name: block all numbers, symbols, and emojis immediately
function filterFullName(value) {
  if (typeof value !== 'string') return ''
  return value.replace(/[^\p{L}\p{M}\s'-]/gu, '')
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
  if (e.key.length === 1 && !/^[\p{L}\p{M}\s'-]$/u.test(e.key)) {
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
  const alphabetRegex = /^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u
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

  // 8 Consultation Topics Data (preserved identically from original)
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

  // 4 Steps for "What Happens Next?" (preserved identically from original)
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
      {/* =====================================================================
          SECTION 01 – CONSULTATION HERO (Dark Obsidian + Tech Consultation SVG)
          ===================================================================== */}
      <section className="flt-rc-hero" aria-label="Consultation Hero">
        <DigitalUniverseBackground variant="hero" nodeCount={32} />
        <ContactWaveOverlay variant="hero" />

        <div className="flt-rc-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-rc-hero-grid">
            {/* Left: Content (preserved verbatim) */}
            <ScrollReveal animation="fade-up" className="flt-rc-hero-content">
              <Breadcrumb />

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

            {/* Right: 3D Business & Technology Consultation Visual */}
            <ScrollReveal animation="scale-up" delay={150}>
              <div className="flt-rc-hero-visual-wrap">
                <div className="flt-rc-hero-visual-stage">
                  <div className="flt-rc-stage-glow" aria-hidden="true"></div>
                  <img
                    src={rcHeroConsultImg}
                    alt="3D consultation workstation showcasing AI solutions, analytics charts, cloud connectivity and strategic planning"
                    className="flt-rc-hero-visual-img"
                    width={1200}
                    height={800}
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 – WHAT CAN WE DISCUSS? (8 Dark Glowing Amber Cards)
          ===================================================================== */}
      <section
        id="consultation-topics"
        className="flt-rc-discuss-section"
        aria-label="What Can We Discuss?"
      >
        <DigitalUniverseBackground variant="subtle" nodeCount={24} />
        <ContactWaveOverlay variant="mid" />

        <div className="flt-rc-container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-rc-section-header">
              <div className="flt-rc-flanked-badge-row">
                <span className="flt-rc-flanked-line" aria-hidden="true"></span>
                <div className="flt-rc-badge">
                  <span className="flt-rc-badge-dot"></span>
                  <span>Scope of Consultation</span>
                </div>
                <span className="flt-rc-flanked-line flt-rc-flanked-line--right" aria-hidden="true"></span>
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
                        <IconComp size={22} />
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

      {/* =====================================================================
          SECTION 03 – CONSULTATION FORM (All 14 Fields & /api/send-consultation)
          ===================================================================== */}
      <section
        id="consultation-form"
        className="flt-rc-form-section"
        aria-label="Consultation Form"
      >
        <DigitalUniverseBackground variant="subtle" nodeCount={24} />
        <ContactWaveOverlay variant="form" />

        <div className="flt-rc-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-rc-section-header">
            <div className="flt-rc-flanked-badge-row">
              <span className="flt-rc-flanked-line" aria-hidden="true"></span>
              <div className="flt-rc-badge">
                <span className="flt-rc-badge-dot"></span>
                <span>Consultation Scoping Brief</span>
              </div>
              <span className="flt-rc-flanked-line flt-rc-flanked-line--right" aria-hidden="true"></span>
            </div>
            <h2 className="flt-rc-section-title">
              Tell Us About Your <span className="flt-rc-gradient-text">Requirements.</span>
            </h2>
            <p className="flt-rc-section-desc">
              Share details about your organisation, current challenges and desired outcomes so our
              team can review your context ahead of the discussion.
            </p>
          </div>

          <div className="flt-rc-form-showcase">
            {/* Left Glowing Clipboard Wing matching Image 2 */}
            <div className="flt-rc-form-wing" aria-hidden="true">
              <RcFormClipboardIllus />
            </div>

            <div className="flt-rc-form-card">
              <div className="flt-rc-form-card-heading">
                <span className="flt-rc-form-card-accent" aria-hidden="true"></span>
                <h3 className="flt-rc-form-card-title">Tell Us About Your Requirements.</h3>
              </div>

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
                          } catch {
                            // Ignore browsers without showPicker support
                          }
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
        </div>
      </section>

      {/* =====================================================================
          SECTION 04 – WHAT HAPPENS NEXT? (4 Dark Cards with Connecting Arrows)
          ===================================================================== */}
      <section className="flt-rc-next-section" aria-label="What Happens Next?">
        <DigitalUniverseBackground variant="subtle" nodeCount={20} />
        <div className="flt-rc-container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-rc-section-header">
              <div className="flt-rc-flanked-badge-row">
                <span className="flt-rc-flanked-line" aria-hidden="true"></span>
                <div className="flt-rc-badge">
                  <span className="flt-rc-badge-dot"></span>
                  <span>Our Structured Process</span>
                </div>
                <span className="flt-rc-flanked-line flt-rc-flanked-line--right" aria-hidden="true"></span>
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
                <div key={step.number} className="flt-rc-step-cell">
                  <TiltCard delay={pIdx * 50}>
                    <div className="flt-rc-step-card">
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
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 05 – REASSURANCE / FINAL CTA (Full-width Dark + Comms Art)
          ===================================================================== */}
      <section className="flt-rc-reassurance-section" aria-label="Reassurance">
        <DigitalUniverseBackground variant="hero" nodeCount={26} />
        <ContactWaveOverlay variant="hero" />

        <div className="flt-rc-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-rc-reassurance-grid">
            <ScrollReveal animation="scale-up" className="flt-rc-reassurance-content">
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

            <ScrollReveal animation="fade-up" delay={120}>
              <div className="flt-rc-closing-visual-wrap">
                <div className="flt-rc-closing-visual-stage">
                  <div className="flt-rc-stage-glow flt-rc-stage-glow--closing" aria-hidden="true"></div>
                  <img
                    src={rcClosingCommsImg}
                    alt="3D illuminated conversation speech bubbles surrounded by email, phone, messaging and advisory scheduling icons"
                    className="flt-rc-closing-visual-img"
                    loading="lazy"
                    width={1200}
                    height={800}
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}

export default RequestConsultation
