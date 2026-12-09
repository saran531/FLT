/**
 * Premium 3D image illustrations for the FAQs page.
 * The artwork follows the approved dark amber / golden-orange knowledge aesthetic.
 * Each export keeps its original component API so Faqs.jsx stays unchanged.
 */

import faqsHero from '../../assets/resources/faqs-hero-3d.webp'
import faqWebDevelopment from '../../assets/resources/faqs-category-web-development.webp'
import faqAiSolutions from '../../assets/resources/faqs-category-ai-solutions.webp'
import faqDigitalMarketing from '../../assets/resources/faqs-category-digital-marketing.webp'
import faqBrandingDesign from '../../assets/resources/faqs-category-branding-design.webp'
import faqBusinessAutomation from '../../assets/resources/faqs-category-business-automation.webp'
import faqCloudSecurity from '../../assets/resources/faqs-category-cloud-security.webp'
import faqTrainingConsulting from '../../assets/resources/faqs-category-training-consulting.webp'
import faqGeneralEnquiries from '../../assets/resources/faqs-category-general-enquiries.webp'
import faqsBottomBook from '../../assets/resources/faqs-bottom-knowledge-book.webp'

export function FaqsHeroIllustration() {
  return (
    <img
      src={faqsHero}
      alt="Golden 3D question mark surrounded by Q&A speech bubbles, a laptop, books, a lightbulb and a magnifying glass"
      className="flt-faq-hero-img"
      width="1380"
      height="760"
      loading="eager"
      fetchPriority="high"
      decoding="async"
    />
  )
}

export function FaqWebDevIllustration() {
  return (
    <img
      src={faqWebDevelopment}
      alt=""
      className="flt-faq-card-img"
      width="992"
      height="580"
      loading="lazy"
      decoding="async"
    />
  )
}

export function FaqAiIllustration() {
  return (
    <img
      src={faqAiSolutions}
      alt=""
      className="flt-faq-card-img"
      width="992"
      height="580"
      loading="lazy"
      decoding="async"
    />
  )
}

export function FaqMarketingIllustration() {
  return (
    <img
      src={faqDigitalMarketing}
      alt=""
      className="flt-faq-card-img"
      width="992"
      height="580"
      loading="lazy"
      decoding="async"
    />
  )
}

export function FaqBrandingIllustration() {
  return (
    <img
      src={faqBrandingDesign}
      alt=""
      className="flt-faq-card-img"
      width="992"
      height="580"
      loading="lazy"
      decoding="async"
    />
  )
}

export function FaqAutomationIllustration() {
  return (
    <img
      src={faqBusinessAutomation}
      alt=""
      className="flt-faq-card-img"
      width="992"
      height="580"
      loading="lazy"
      decoding="async"
    />
  )
}

export function FaqCloudSecurityIllustration() {
  return (
    <img
      src={faqCloudSecurity}
      alt=""
      className="flt-faq-card-img"
      width="992"
      height="580"
      loading="lazy"
      decoding="async"
    />
  )
}

export function FaqTrainingIllustration() {
  return (
    <img
      src={faqTrainingConsulting}
      alt=""
      className="flt-faq-card-img"
      width="992"
      height="580"
      loading="lazy"
      decoding="async"
    />
  )
}

export function FaqGeneralEnquiriesIllustration() {
  return (
    <img
      src={faqGeneralEnquiries}
      alt=""
      className="flt-faq-card-img"
      width="992"
      height="580"
      loading="lazy"
      decoding="async"
    />
  )
}

export function FaqsBottomBookIllustration() {
  return (
    <img
      src={faqsBottomBook}
      alt="Glowing open book with a golden question mark and connected technology icons"
      className="flt-faq-bottom-img"
      width="1918"
      height="539"
      loading="lazy"
      decoding="async"
    />
  )
}
