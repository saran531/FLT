import React from 'react'

function getText(node) {
  if (typeof node === 'string') return node
  if (typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(getText).join('')
  if (React.isValidElement(node)) return getText(node.props.children)
  return ''
}

export function FallingWords({
  children,
  active = true,
  isAssemblyActive = true,
  baseDelay = 0,
  stagger = 110,
  duration = 540,
  as: Component = null,
  className = '',
  ...props
}) {
  if (!isAssemblyActive) {
    if (Component) {
      return (
        <Component className={className} {...props}>
          {children}
        </Component>
      )
    }
    return <>{children}</>
  }

  const fullText = getText(children)
  let wordCounter = 0

  function processNode(node) {
    if (typeof node === 'string' || typeof node === 'number') {
      const str = String(node)
      const tokens = str.split(/(\s+)/)

      return tokens.map((token, i) => {
        if (/^\s+$/.test(token)) {
          return token
        }
        if (!token) return null

        const idx = wordCounter++
        const delay = baseDelay + idx * stagger

        return (
          <span key={i} className="flt-falling-word-wrap">
            <span
              className={`flt-falling-word ${active ? 'flt-falling-word--active' : 'flt-falling-word--waiting'}`}
              style={{
                '--word-delay': `${delay}ms`,
                '--word-duration': `${duration}ms`,
                animationDelay: `${delay}ms`,
                animationDuration: `${duration}ms`,
              }}
            >
              {token}
            </span>
          </span>
        )
      })
    }

    if (React.isValidElement(node)) {
      return React.cloneElement(
        node,
        { key: node.key || `elem-${wordCounter}` },
        processNode(node.props.children)
      )
    }

    if (Array.isArray(node)) {
      return node.map((child, i) => (
        <React.Fragment key={i}>{processNode(child)}</React.Fragment>
      ))
    }

    return node
  }

  const content = (
    <span role="text" aria-label={fullText}>
      {processNode(children)}
    </span>
  )

  if (Component) {
    return (
      <Component className={className} {...props}>
        {content}
      </Component>
    )
  }

  return content
}

export default FallingWords
