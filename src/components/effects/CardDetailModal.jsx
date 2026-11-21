import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { X, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'

function CardDetailModal({ isOpen, onClose, data }) {
  const modalContentRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    // Lock body scroll to prevent background scrolling
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Focus modal content for accessibility
    if (modalContentRef.current) {
      modalContentRef.current.focus()
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
    }
  }, [isOpen, onClose])

  if (!isOpen || !data) return null

  const IconComp = data.icon || Sparkles
  const itemsList = data.offerings || data.solutions || data.topics || data.items || []
  const itemsHeading =
    data.itemsLabel ||
    (data.offerings
      ? 'Key Service Capabilities & Deliverables'
      : data.solutions
      ? 'Tailored Industry Solutions'
      : data.topics
      ? 'Curated Topics & Insights'
      : 'Key Focus Areas')

  const modalNode = (
    <div
      className="flt-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="flt-modal-title"
    >
      <div
        className="flt-modal-container"
        onClick={(e) => e.stopPropagation()}
        ref={modalContentRef}
        tabIndex={-1}
      >
        {/* Header Ribbon / Glow Accent */}
        <div className="flt-modal-top-accent" aria-hidden="true" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="flt-modal-close-btn"
          aria-label="Close modal dialog"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="flt-modal-header">
          <div className="flt-modal-badge-row">
            {data.number && <span className="flt-modal-num-badge">{data.number}</span>}
            {data.tag && <span className="flt-modal-tag-badge">{data.tag}</span>}
          </div>

          <div className="flt-modal-title-row">
            <div className="flt-modal-icon-wrap" aria-hidden="true">
              <IconComp size={28} />
            </div>
            <div>
              <h2 id="flt-modal-title" className="flt-modal-title">
                {data.title}
              </h2>
              {data.headline && <div className="flt-modal-headline">{data.headline}</div>}
            </div>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flt-modal-body">
          {/* Main Description */}
          {data.description && (
            <div className="flt-modal-desc-wrap">
              {data.description.split('\n\n').map((paragraph, pIdx) => (
                <p key={pIdx} className="flt-modal-paragraph">
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          {/* List of Offerings / Solutions / Topics */}
          {itemsList.length > 0 && (
            <div className="flt-modal-items-section">
              <h3 className="flt-modal-items-title">{itemsHeading}</h3>
              <div className="flt-modal-items-grid">
                {itemsList.map((item, idx) => (
                  <div key={idx} className="flt-modal-item">
                    <CheckCircle2 size={16} className="flt-modal-item-icon" aria-hidden="true" />
                    <span>{typeof item === 'string' ? item.replace(/\.$/, '') : item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Business Outcomes Callout */}
          {(data.businessOutcomes || data.outcomes) && (
            <div className="flt-modal-outcomes-box">
              <div className="flt-modal-outcomes-label">
                <Sparkles size={16} aria-hidden="true" />
                <span>Strategic Business Outcome</span>
              </div>
              <p className="flt-modal-outcomes-text">
                {data.businessOutcomes || data.outcomes}
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer / CTAs */}
        <div className="flt-modal-footer">
          {data.route ? (
            <Link
              to={data.route}
              onClick={onClose}
              className="flt-modal-btn-primary"
            >
              <span>{data.cta || 'View Dedicated Page'}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          ) : (
            <Link
              to="/request-consultation"
              onClick={onClose}
              className="flt-modal-btn-primary"
            >
              <span>{data.cta || 'Request a Consultation'}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          )}

          <button
            type="button"
            onClick={onClose}
            className="flt-modal-btn-secondary"
          >
            Close Overview
          </button>
        </div>
      </div>
    </div>
  )

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : null
}

export default CardDetailModal
