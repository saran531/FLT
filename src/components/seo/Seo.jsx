import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { applyPageSeo } from '../../utils/seoDom'

/**
 * Keeps document metadata and JSON-LD structured data aligned with the
 * current route during client-side navigation.
 */
function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    applyPageSeo(pathname)
  }, [pathname])

  return null
}

export default Seo
