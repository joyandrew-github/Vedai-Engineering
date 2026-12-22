import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function setMetaTag(selector, attrName, attrValue, content) {
  if (!content) return
  let tag = document.querySelector(selector)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export function usePageMeta({ title, description, keywords }) {
  const { pathname } = useLocation()

  useEffect(() => {
    const canonicalUrl =
      typeof window !== 'undefined' ? `${window.location.origin}${pathname}` : pathname

    if (title) {
      document.title = title
      setMetaTag('meta[property="og:title"]', 'property', 'og:title', title)
      setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title)
    }

    if (description) {
      setMetaTag('meta[name="description"]', 'name', 'description', description)
      setMetaTag('meta[property="og:description"]', 'property', 'og:description', description)
      setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description)
    }

    if (keywords) {
      setMetaTag('meta[name="keywords"]', 'name', 'keywords', keywords)
    }

    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl)

    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', canonicalUrl)
  }, [title, description, keywords, pathname])
}
