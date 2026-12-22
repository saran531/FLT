import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Mail,
  Phone,
  Globe,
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
import TiltCard from '../../components/effects/TiltCard'
import ScrollReveal from '../../components/effects/ScrollReveal'
import Breadcrumb from '../../components/common/Breadcrumb'
import { COMPANY_OFFICES } from '../../data/companyInfo'
import { WHATSAPP_URL } from '../../data/navigation'
import OfficesMap from '../../components/contact/OfficesMap'
import CountryPhoneInput from '../../components/common/CountryPhoneInput'
import {
  ContactWaveOverlay,
  ContactHeroEnergyBeam,
} from '../../components/contact/ContactIllustrations'
import logoImg from '../../assets/logo/download.webp'
import heroLaptopImg from '../../assets/contact/contact-hero-laptop.webp'
import officeMalaysiaImg from '../../assets/contact/contact-office-malaysia.webp'
import officeIndiaImg from '../../assets/contact/contact-office-india.webp'
import closingSunsetImg from '../../assets/contact/contact-closing-sunset.webp'
import '../../styles/contactRedesign.css'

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
      {/* =====================================================================
          SECTION 01 – CONTACT HERO (Dark Obsidian + Warm Luminous Orange Waves)
          ===================================================================== */}
      <section className="flt-contact-hero" aria-label="Contact Hero" data-universe-beat="0">
        <DigitalUniverseBackground variant="hero" nodeCount={32} />
        <ContactWaveOverlay variant="hero" />

        <div className="flt-contact-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-contact-hero-grid">
            <ScrollReveal animation="fade-up" className="flt-contact-hero-content">
              <Breadcrumb />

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
                  <span>Start a Project</span>
                  <ArrowRight size={18} />
                </a>
                <a href="#contact-info" className="flt-contact-btn-secondary">
                  <span>View Contact Details</span>
                </a>
              </div>
            </ScrollReveal>

            {/* Right Visual Stage: Realistic 3D Laptop + Golden Energy Beam + Floating Contact Card */}
            <ScrollReveal animation="scale-up" delay={150}>
              <div className="flt-contact-hero-visual-stage">
                <img
                  src={heroLaptopImg}
                  alt=""
                  className="flt-contact-hero-laptop-img"
                  aria-hidden="true"
                  width={1152}
                  height={864}
                />
                <ContactHeroEnergyBeam />
                <div className="flt-contact-hero-card-float">
                  <TiltCard perspective={1200}>
                    <div className="flt-contact-hero-visual-card">
                    <div className="flt-contact-hero-visual-backdrop"></div>

                    {/* Top Badge */}
                    <div className="flt-contact-hero-card-topbar">
                      <span className="flt-contact-hero-card-brand">
                        <img src={logoImg} alt="" className="flt-contact-hero-brand-icon" aria-hidden="true" width={512} height={512} />
                        <span>Faithandlifetech Connect</span>
                      </span>
                      <span className="flt-contact-hero-card-status">
                        <Sparkles size={14} /> Open For Enquiries
                      </span>
                    </div>

                    {/* Floating Central Collaboration Hub */}
                    <div className="flt-contact-hero-node-center">
                      <MessageSquare size={30} />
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
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 02 – LET'S CONNECT, OFFICIAL OFFICES & FIND OUR OFFICES MAP
          ===================================================================== */}
      <section id="contact-info" className="flt-contact-info-section" aria-label="Contact Information" data-universe-beat="1">
        <DigitalUniverseBackground variant="subtle" nodeCount={26} />
        <ContactWaveOverlay variant="mid" />

        <div className="flt-contact-container" style={{ position: 'relative', zIndex: 2 }}>
          <ScrollReveal animation="fade-up">
            <div className="flt-contact-section-header">
              <div className="flt-contact-flanked-badge-row">
                <span className="flt-contact-flanked-line" aria-hidden="true"></span>
                <div className="flt-contact-badge">
                  <span className="flt-contact-badge-dot"></span>
                  <span>Faithandlifetech Official Channels</span>
                </div>
                <span className="flt-contact-flanked-line flt-contact-flanked-line--right" aria-hidden="true"></span>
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
                  <Mail size={22} />
                </div>
                <div className="flt-contact-card-label">Email Us</div>
                <div className="flt-contact-card-value">
                  <a
                    href="mailto:reachus@faithandlifetech.com"
                    className="flt-contact-card-link"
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
                  <Phone size={22} />
                </div>
                <div className="flt-contact-card-label">Call Us</div>
                <div className="flt-contact-card-value">
                  <a
                    href="tel:+917530064066"
                    className="flt-contact-card-link"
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
                  <MessageCircle size={22} />
                </div>
                <div className="flt-contact-card-label">WhatsApp</div>
                <div className="flt-contact-card-value">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flt-contact-card-link"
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
                  <Globe size={22} />
                </div>
                <div className="flt-contact-card-label">Official Website</div>
                <div className="flt-contact-card-value">
                  <a
                    href="https://www.faithandlifetech.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flt-contact-card-link"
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
              OFFICIAL OFFICE LOCATIONS (Light Cream Glowing Cards - Malaysia & India)
              ===================================================================== */}
          <div className="flt-contact-offices-wrap" aria-label="Official Office Locations">
            <div className="flt-contact-offices-header">
              <div className="flt-contact-flanked-badge-row">
                <span className="flt-contact-flanked-line" aria-hidden="true"></span>
                <div className="flt-contact-badge" style={{ marginBottom: 0 }}>
                  <span className="flt-contact-badge-dot"></span>
                  <span>Corporate Presence</span>
                </div>
                <span className="flt-contact-flanked-line flt-contact-flanked-line--right" aria-hidden="true"></span>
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
                <div className="flt-contact-office-card flt-contact-office-card--split">
                  <div className="flt-office-photo-col">
                    <img
                      src={officeMalaysiaImg}
                      alt="Kuala Lumpur Petronas Twin Towers skyline near Faithandlifetech Malaysia Headquarters"
                      className="flt-office-landmark-img"
                      loading="lazy"
                      width={640}
                      height={853}
                    />
                  </div>

                  <div className="flt-office-details-col">
                    <div className="flt-office-card-top">
                      <div>
                        <div className="flt-office-card-kicker">Corporate Headquarters</div>
                        <h4 className="flt-office-heading">{COMPANY_OFFICES.malaysia.label}</h4>
                      </div>
                      <div className="flt-office-badge">
                        <span>Headquarters</span>
                      </div>
                    </div>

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
                      <a
                        href={COMPANY_OFFICES.malaysia.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flt-office-maps-text-link"
                        aria-label="Get Directions on Maps for Malaysia Headquarters (opens in new tab)"
                      >
                        <span>Get Directions on Maps</span>
                        <ArrowRight size={14} />
                      </a>
                      <a
                        href="#contact-form"
                        className="flt-office-maps-link"
                        aria-label="Contact Malaysia Headquarters via enquiry form"
                      >
                        <span>Contact Malaysia</span>
                        <ArrowRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>

              {/* India Office Card */}
              <TiltCard delay={50}>
                <div className="flt-contact-office-card flt-contact-office-card--split">
                  <div className="flt-office-photo-col">
                    <img
                      src={officeIndiaImg}
                      alt="Madurai heritage temple architecture near Faithandlifetech India Office"
                      className="flt-office-landmark-img"
                      loading="lazy"
                      width={640}
                      height={853}
                    />
                  </div>

                  <div className="flt-office-details-col">
                    <div className="flt-office-card-top">
                      <div>
                        <div className="flt-office-card-kicker">Regional Office</div>
                        <h4 className="flt-office-heading">{COMPANY_OFFICES.india.label}</h4>
                      </div>
                      <div className="flt-office-badge">
                        <span>Operations &amp; Delivery</span>
                      </div>
                    </div>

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
                      <a
                        href={COMPANY_OFFICES.india.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flt-office-maps-text-link"
                        aria-label="Get Directions on Maps for India Office (opens in new tab)"
                      >
                        <span>Get Directions on Maps</span>
                        <ArrowRight size={14} />
                      </a>
                      <a
                        href="#contact-form"
                        className="flt-office-maps-link"
                        aria-label="Contact India Office via enquiry form"
                      >
                        <span>Contact India</span>
                        <ArrowRight size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>
          </div>

          {/* =====================================================================
              FIND OUR OFFICES – INTERACTIVE MAP SECTION (OfficesMap preserved)
              ===================================================================== */}
          <div className="flt-contact-map-section" aria-label="Find Our Offices Interactive Map">
            <div className="flt-contact-map-header">
              <div className="flt-contact-flanked-badge-row">
                <span className="flt-contact-flanked-line" aria-hidden="true"></span>
                <div className="flt-contact-badge" style={{ marginBottom: 0 }}>
                  <span className="flt-contact-badge-dot"></span>
                  <span>Interactive Global Map</span>
                </div>
                <span className="flt-contact-flanked-line flt-contact-flanked-line--right" aria-hidden="true"></span>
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

      {/* =====================================================================
          SECTION 03 – CONTACT FORM (Dark Luminous Stage + Light Cream Form Card)
          ===================================================================== */}
      <section id="contact-form" className="flt-contact-form-section" aria-label="Contact Form" data-universe-beat="2">
        <DigitalUniverseBackground variant="subtle" nodeCount={24} />
        <ContactWaveOverlay variant="form" />

        <div className="flt-contact-container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="flt-contact-section-header">
            <div className="flt-contact-flanked-badge-row">
              <span className="flt-contact-flanked-line" aria-hidden="true"></span>
              <div className="flt-contact-badge">
                <span className="flt-contact-badge-dot"></span>
                <span>Project &amp; Service Enquiries</span>
              </div>
              <span className="flt-contact-flanked-line flt-contact-flanked-line--right" aria-hidden="true"></span>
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

      {/* =====================================================================
          SECTION 04 – CLOSING CTA (Dark Left + Sunset Mountain Silhouette Right)
          ===================================================================== */}
      <section className="flt-contact-closing-section" aria-label="Closing Message" data-universe-beat="3">
        <DigitalUniverseBackground variant="hero" nodeCount={22} />
        <img
          src={closingSunsetImg}
          alt=""
          className="flt-contact-closing-sunset-img"
          aria-hidden="true"
          loading="lazy"
          width={1344}
          height={756}
        />
        <div className="flt-contact-closing-scrim" aria-hidden="true" />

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
