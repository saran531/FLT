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
} from 'lucide-react'
import DigitalUniverseBackground from '../../components/effects/DigitalUniverseBackground'
import DigitalBlueprintGrid from '../../components/effects/DigitalBlueprintGrid'
import TiltCard from '../../components/effects/TiltCard'
import ScrollReveal from '../../components/effects/ScrollReveal'
import CinematicDivider from '../../components/effects/CinematicDivider'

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
  })

  // Validation & Submission States
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [formNotice, setFormNotice] = useState(null)

  // Handle field change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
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
      if (!value || !value.trim()) {
        error = 'Please enter your full name.'
      } else if (value.trim().length < 2) {
        error = 'Name must be at least 2 characters.'
      }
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
      const phoneRegex = /^[\d\s+\-().]{7,20}$/
      if (!value || !value.trim()) {
        error = 'Please enter your phone number.'
      } else if (!phoneRegex.test(value.trim())) {
        error = 'Please enter a valid phone number with country code (e.g. +91 98765 43210).'
      }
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

    if (!formData.fullName || !formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.'
      isValid = false
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Name must be at least 2 characters.'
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

    const phoneRegex = /^[\d\s+\-().]{7,20}$/
    if (!formData.phone || !formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.'
      isValid = false
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number.'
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

  // Handle Form Submission
  // Note: Following project rules, since no live backend submission API is currently configured in this codebase,
  // we do not show a fake success message. We validate completely and provide an honest status modal/notice with direct email client handoff.
  const handleSubmit = (e) => {
    e.preventDefault()

    if (validateAll()) {
      setFormNotice({
        type: 'info',
        title: 'Form Validated – Ready to Transmit',
        message:
          'Our online backend submission gateway is currently in integration phase. Your enquiry details have been validated successfully on your device. To ensure your request reaches us immediately without delay, you can launch your email client with your pre-filled enquiry or connect directly with our team.',
        mailSubject: encodeURIComponent(`[Enquiry: ${formData.enquiryType}] - ${formData.fullName}`),
        mailBody: encodeURIComponent(
          `Dear FaithAndLifeTech Team,\n\nI would like to submit an enquiry with the following details:\n\n` +
            `• Full Name: ${formData.fullName}\n` +
            `• Organisation: ${formData.businessName || 'N/A'}\n` +
            `• Email: ${formData.email}\n` +
            `• Phone: ${formData.phone}\n` +
            `• Type of Enquiry: ${formData.enquiryType}\n` +
            `• Service Interested In: ${formData.serviceInterested}\n` +
            `• Preferred Contact Method: ${formData.preferredContactMethod}\n\n` +
            `Requirement Details:\n${formData.requirementDescription}\n\n` +
            `I have consented to the FaithAndLifeTech Privacy Policy.`
        ),
      })
    } else {
      // Focus on first error element if possible
      const firstErrorKey = Object.keys(errors)[0]
      if (firstErrorKey) {
        const element = document.getElementById(firstErrorKey)
        if (element) {
          element.focus()
        }
      }
    }
  }

  return (
    <div className="flt-contact-page">
      {/* Embedded Component Styles strictly scoped to Contact page */}
      <style>{`
        /* ==========================================================================
           FaithAndLifeTech - Contact Page Stylesheet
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
                      FaithAndLifeTech Connect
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
                <span>FaithAndLifeTech Official Channels</span>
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

            {/* Website Card */}
            <TiltCard delay={100}>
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

            {/* Location Card */}
            <TiltCard delay={150}>
              <div className="flt-contact-card" style={{ height: '100%' }}>
                <div className="flt-contact-card-icon-wrap" aria-hidden="true">
                  <MapPin size={24} />
                </div>
                <div className="flt-contact-card-label">Location</div>
                <div className="flt-contact-card-value">India</div>
                <div className="flt-contact-card-desc">
                  Delivering technology, AI enablement, and digital consulting nationwide and globally.
                </div>
                <div className="flt-contact-card-action" style={{ color: '#8C4700' }}>
                  <span>Nationwide &amp; Global</span>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Business Transparency & Verified Location Instruction Compliance */}
          <div className="flt-contact-location-meta">
            <Shield size={20} color="#FF6B00" style={{ flexShrink: 0 }} />
            <div>
              <strong>FaithAndLifeTech Corporate Operations:</strong> Operating from India, serving
              clients across regions through digital consultation and technology delivery. Public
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
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="+91 98765 43210"
                    className={`flt-contact-input ${
                      touched.phone && errors.phone ? 'flt-contact-input--error' : ''
                    }`}
                    aria-required="true"
                    aria-invalid={touched.phone && Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {touched.phone && errors.phone && (
                    <span id="phone-error" className="flt-contact-error-msg">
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
                  {touched.requirementDescription && errors.requirementDescription && (
                    <span id="requirementDescription-error" className="flt-contact-error-msg">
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
                      . I agree to FaithAndLifeTech processing my enquiry information in accordance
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

              {/* Submit Area */}
              <div className="flt-contact-submit-area">
                <button type="submit" className="flt-contact-submit-btn">
                  <span>Send Enquiry</span>
                  <Send size={18} />
                </button>
              </div>
            </form>

            {/* Honest Handoff Information Banner shown upon validation */}
            {formNotice && (
              <div className="flt-contact-handoff-banner" role="alert">
                <div className="flt-contact-handoff-title">
                  <CheckCircle2 size={22} color="#FF6B00" />
                  <span>{formNotice.title}</span>
                </div>
                <p className="flt-contact-handoff-text">{formNotice.message}</p>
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
              <span>FaithAndLifeTech Partnership</span>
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
