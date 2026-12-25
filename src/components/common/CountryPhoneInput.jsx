import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Search, Check } from 'lucide-react'
import { COUNTRIES, DEFAULT_COUNTRY, validatePhoneDigits } from '../../data/countryPhoneCodes'

/**
 * Reusable Country Code + Phone Number Input Component
 * Adheres strictly to Faithandlifetech styling & input validation standards
 */
export default function CountryPhoneInput({
  id = 'phone',
  name = 'phone',
  value = '', // Can be national digits or full international string (+91 9876543210)
  onChange,
  onBlur,
  error,
  touched,
  required = true,
  ariaDescribedBy,
  className = '',
  disabled = false,
}) {
  const [selectedCountry, setSelectedCountry] = useState(DEFAULT_COUNTRY)
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [digits, setDigits] = useState('')

  const containerRef = useRef(null)
  const dropdownRef = useRef(null)
  const searchInputRef = useRef(null)
  const inputRef = useRef(null)

  // Initialize or synchronize internal digits from value prop
  // This effect synchronizes the controlled value into the component's split input state.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (typeof value === 'string') {
      // If the incoming value contains a country dialCode like "+91 9876543210"
      if (value.startsWith('+')) {
        const matchingCountry = COUNTRIES.find((c) => value.startsWith(c.dialCode))
        if (matchingCountry) {
          setSelectedCountry(matchingCountry)
          const extractedDigits = value.slice(matchingCountry.dialCode.length).replace(/\D/g, '')
          setDigits(extractedDigits.slice(0, matchingCountry.maxDigits))
          return
        }
      }
      const rawDigits = value.replace(/\D/g, '')
      setDigits(rawDigits.slice(0, selectedCountry.maxDigits))
    } else {
      setDigits('')
    }
  }, [value, selectedCountry.maxDigits])
  /* eslint-enable react-hooks/set-state-in-effect */

  // Handle clicking outside to close the dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      // Focus search input on open
      setTimeout(() => {
        searchInputRef.current?.focus()
      }, 50)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  // Filter countries by query
  const filteredCountries = COUNTRIES.filter((c) => {
    const q = searchQuery.toLowerCase().trim()
    if (!q) return true
    return (
      c.name.toLowerCase().includes(q) ||
      c.dialCode.includes(q) ||
      c.code.toLowerCase().includes(q)
    )
  })

  // Handle digit input change
  const handleDigitChange = (e) => {
    const numericOnly = e.target.value.replace(/\D/g, '').slice(0, selectedCountry.maxDigits)
    setDigits(numericOnly)

    const fullInternationalNumber = numericOnly ? `${selectedCountry.dialCode} ${numericOnly}` : ''
    const validationError = validatePhoneDigits(numericOnly, selectedCountry)

    if (onChange) {
      onChange({
        target: {
          name,
          value: fullInternationalNumber,
        },
        fullNumber: fullInternationalNumber,
        nationalDigits: numericOnly,
        country: selectedCountry,
        isValid: !validationError,
        validationError,
      })
    }
  }

  // Strictly block non-digit keys on keydown
  const handleKeyDown = (e) => {
    // Allow control keys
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

    // Allow Ctrl / Cmd combinations
    if (e.ctrlKey || e.metaKey) {
      return
    }

    // Block any non-digit character immediately
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault()
      return
    }

    // Block extra digits beyond maxDigits (e.g. exactly 10 for India)
    const hasSelection = inputRef.current && inputRef.current.selectionStart !== inputRef.current.selectionEnd
    if (!hasSelection && digits.length >= selectedCountry.maxDigits) {
      e.preventDefault()
    }
  }

  // Strictly filter pasted content to digits only, respecting maxDigits
  const handlePaste = (e) => {
    e.preventDefault()
    const pastedText = e.clipboardData?.getData('text') || ''
    const cleanPasted = pastedText.replace(/\D/g, '')
    const target = inputRef.current
    const start = target ? target.selectionStart || 0 : digits.length
    const end = target ? target.selectionEnd || 0 : digits.length
    const combined = digits.slice(0, start) + cleanPasted + digits.slice(end)
    const newDigits = combined.slice(0, selectedCountry.maxDigits)
    setDigits(newDigits)

    const fullInternationalNumber = newDigits ? `${selectedCountry.dialCode} ${newDigits}` : ''
    const validationError = validatePhoneDigits(newDigits, selectedCountry)

    if (onChange) {
      onChange({
        target: {
          name,
          value: fullInternationalNumber,
        },
        fullNumber: fullInternationalNumber,
        nationalDigits: newDigits,
        country: selectedCountry,
        isValid: !validationError,
        validationError,
      })
    }
  }

  // Handle Country Selection
  const handleSelectCountry = (country) => {
    setSelectedCountry(country)
    setIsOpen(false)
    setSearchQuery('')

    // Clamp current digits to new country's max digits
    const clampedDigits = digits.slice(0, country.maxDigits)
    setDigits(clampedDigits)

    const fullInternationalNumber = clampedDigits ? `${country.dialCode} ${clampedDigits}` : ''
    const validationError = validatePhoneDigits(clampedDigits, country)

    if (onChange) {
      onChange({
        target: {
          name,
          value: fullInternationalNumber,
        },
        fullNumber: fullInternationalNumber,
        nationalDigits: clampedDigits,
        country,
        isValid: !validationError,
        validationError,
      })
    }

    // Re-focus phone input
    inputRef.current?.focus()
  }

  const hasError = touched && Boolean(error)

  return (
    <div
      ref={containerRef}
      className={`flt-phone-input-wrap ${hasError ? 'flt-phone-input-wrap--error' : ''} ${className}`}
      style={{
        position: 'relative',
        width: '100%',
      }}
    >
      <div
        className="flt-phone-input-box"
        style={{
          display: 'flex',
          alignItems: 'stretch',
          width: '100%',
          borderRadius: '8px',
          backgroundColor: '#FFFFFF',
          border: hasError ? '1.5px solid #E53935' : '1.5px solid #DED6C7',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
          boxSizing: 'border-box',
          overflow: 'visible',
        }}
      >
        {/* Country Selector Trigger Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={`Selected country: ${selectedCountry.name} (${selectedCountry.dialCode}). Click to change country.`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '11px 12px 11px 14px',
            backgroundColor: '#FAF7F2',
            border: 'none',
            borderRight: '1.5px solid #EAE0D0',
            borderTopLeftRadius: '7px',
            borderBottomLeftRadius: '7px',
            cursor: disabled ? 'not-allowed' : 'pointer',
            fontSize: '0.94rem',
            fontWeight: 600,
            color: '#222222',
            userSelect: 'none',
            whiteSpace: 'nowrap',
            transition: 'background-color 0.2s ease',
          }}
          onMouseEnter={(e) => {
            if (!disabled) e.currentTarget.style.backgroundColor = '#F2ECE2'
          }}
          onMouseLeave={(e) => {
            if (!disabled) e.currentTarget.style.backgroundColor = '#FAF7F2'
          }}
        >
          <span style={{ fontSize: '1.25rem', lineHeight: 1 }} aria-hidden="true">
            {selectedCountry.flag}
          </span>
          <span style={{ color: '#444444', letterSpacing: '-0.01em' }}>
            {selectedCountry.dialCode}
          </span>
          <ChevronDown
            size={14}
            style={{
              color: '#777777',
              transform: isOpen ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.2s ease',
            }}
          />
        </button>

        {/* National Number Input */}
        <input
          ref={inputRef}
          type="tel"
          id={id}
          name={name}
          inputMode="numeric"
          pattern="[0-9]*"
          value={digits}
          onChange={handleDigitChange}
          onKeyDown={handleKeyDown}
          onPaste={handlePaste}
          onBlur={onBlur}
          disabled={disabled}
          placeholder={selectedCountry.placeholder}
          aria-required={required}
          aria-invalid={hasError}
          aria-describedby={ariaDescribedBy}
          maxLength={selectedCountry.maxDigits}
          style={{
            flex: 1,
            border: 'none',
            outline: 'none',
            padding: '12px 14px',
            fontSize: '0.96rem',
            fontFamily: 'inherit',
            color: '#222222',
            backgroundColor: 'transparent',
            boxSizing: 'border-box',
            width: '100%',
          }}
        />
      </div>

      {/* Country Selection Dropdown Modal */}
      {isOpen && (
        <div
          ref={dropdownRef}
          role="listbox"
          aria-label="Country phone codes"
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            zIndex: 9999,
            width: 'min(360px, 92vw)',
            maxHeight: '340px',
            backgroundColor: '#FFFFFF',
            border: '1.5px solid #FF8C00',
            borderRadius: '10px',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            animation: 'fltFadeIn 0.15s ease-out',
          }}
        >
          {/* Search Header */}
          <div
            style={{
              padding: '10px 12px',
              borderBottom: '1px solid #F0E8DC',
              backgroundColor: '#FFFDF9',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Search size={15} color="#FF6B00" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search country or code..."
              style={{
                width: '100%',
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: '0.88rem',
                fontFamily: 'inherit',
                color: '#222222',
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') setIsOpen(false)
              }}
            />
          </div>

          {/* Scrollable Country List */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              maxHeight: '280px',
            }}
          >
            {filteredCountries.length === 0 ? (
              <div
                style={{
                  padding: '16px',
                  textAlign: 'center',
                  fontSize: '0.86rem',
                  color: '#888888',
                }}
              >
                No matching countries found
              </div>
            ) : (
              filteredCountries.map((country) => {
                const isSelected = country.code === selectedCountry.code
                return (
                  <div
                    key={country.code}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectCountry(country)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      cursor: 'pointer',
                      fontSize: '0.88rem',
                      color: '#222222',
                      backgroundColor: isSelected ? '#FFF6ED' : 'transparent',
                      borderBottom: '1px solid #FAF4EB',
                      transition: 'background-color 0.15s ease',
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) e.currentTarget.style.backgroundColor = '#FBF8F3'
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>{country.flag}</span>
                      <span style={{ fontWeight: isSelected ? 700 : 500 }}>
                        {country.name}
                      </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span
                        style={{
                          fontSize: '0.82rem',
                          color: '#666666',
                          fontVariantNumeric: 'tabular-nums',
                          fontWeight: 600,
                        }}
                      >
                        {country.dialCode}
                      </span>
                      {isSelected && <Check size={14} color="#FF6B00" />}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      )}
    </div>
  )
}
