import { useState, useEffect, useRef } from 'react'
import { Search } from 'lucide-react'

const TARGET_TEXT = 'Faithandlifetech'

function SearchBarIntro({ isReady, isVisible, onSearchSubmit }) {
  const [typedText, setTypedText] = useState('')
  const [isClicking, setIsClicking] = useState(false)
  const submittedRef = useRef(false)
  const onSubmitRef = useRef(onSearchSubmit)

  useEffect(() => {
    onSubmitRef.current = onSearchSubmit
  }, [onSearchSubmit])

  useEffect(() => {
    if (!isReady || !isVisible) return undefined

    let charIndex = 0
    let startDelay = null
    let typingInterval = null
    let pauseTimer = null
    let clickTimer = null

    startDelay = window.setTimeout(() => {
      typingInterval = window.setInterval(() => {
        if (submittedRef.current) {
          window.clearInterval(typingInterval)
          return
        }

        charIndex += 1
        setTypedText(TARGET_TEXT.slice(0, charIndex))

        if (charIndex >= TARGET_TEXT.length) {
          window.clearInterval(typingInterval)
          pauseTimer = window.setTimeout(() => {
            if (submittedRef.current) return
            setIsClicking(true)
            clickTimer = window.setTimeout(() => {
              if (submittedRef.current) return
              submittedRef.current = true
              onSubmitRef.current?.()
            }, 380)
          }, 420)
        }
      }, 78)
    }, 360)

    return () => {
      window.clearTimeout(startDelay)
      window.clearInterval(typingInterval)
      window.clearTimeout(pauseTimer)
      window.clearTimeout(clickTimer)
    }
  }, [isReady, isVisible])

  const handleManualSubmit = (event) => {
    event.preventDefault()
    if (submittedRef.current || !isVisible) return
    submittedRef.current = true
    setTypedText(TARGET_TEXT)
    setIsClicking(true)
    window.setTimeout(() => {
      onSubmitRef.current?.()
    }, 260)
  }

  return (
    <div className={`intro-search-stage${!isVisible ? ' is-hidden' : ''}`}>
      <form className="intro-search-form" onSubmit={handleManualSubmit} role="search">
        <div className="intro-search-text-wrap" aria-live="polite">
          {typedText ? (
            <span>{typedText}</span>
          ) : (
            <span className="intro-search-placeholder">Search destination…</span>
          )}
          <span className="intro-typing-cursor" aria-hidden="true" />
        </div>

        <button
          type="submit"
          className={`intro-search-btn${isClicking ? ' is-clicking' : ''}`}
          aria-label="Search Faithandlifetech"
        >
          <span className="intro-search-ripple" aria-hidden="true" />
          <Search size={19} aria-hidden="true" />
        </button>
      </form>
      <p className="intro-search-caption">Empowering Businesses · Enriching Lives</p>
    </div>
  )
}

export default SearchBarIntro
