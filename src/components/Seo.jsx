import { useEffect } from 'react'
import { company } from '../data/siteContent'

const DEFAULT_IMAGE = `${company.siteUrl}/BTT%20Logo.jpeg`

function upsertMeta(selector, attributes) {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })
}

function upsertLink(selector, attributes) {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('link')
    document.head.appendChild(element)
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })
}

function Seo({
  title,
  description,
  path = '/',
  image = DEFAULT_IMAGE,
  robots = 'index, follow',
  keywords,
  schema,
}) {
  useEffect(() => {
    const canonicalUrl = path === '/' ? company.siteUrl : `${company.siteUrl}${path}`

    document.title = title

    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots })

    if (keywords) {
      upsertMeta('meta[name="keywords"]', { name: 'keywords', content: keywords })
    }

    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: company.name })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: image })

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: image })

    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl })

    const schemaElementId = 'page-schema'
    const existingSchema = document.getElementById(schemaElementId)
    if (existingSchema) {
      existingSchema.remove()
    }

    if (schema) {
      const script = document.createElement('script')
      script.id = schemaElementId
      script.type = 'application/ld+json'
      script.textContent = JSON.stringify(schema)
      document.head.appendChild(script)
    }

    return () => {
      const script = document.getElementById(schemaElementId)
      if (script) {
        script.remove()
      }
    }
  }, [description, image, keywords, path, robots, schema, title])

  return null
}

export default Seo
