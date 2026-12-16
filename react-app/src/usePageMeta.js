import { useEffect } from 'react'

function setTag(selector, attr, value, create) {
  let el = document.head.querySelector(selector)
  if (!el && create) { el = document.createElement(create.tag); Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v)); document.head.appendChild(el) }
  if (el) el.setAttribute(attr, value)
}

/** Sets the browser tab title and the search / share tags for the current page.
 *  (The built HTML already carries the same text for crawlers that do not run JavaScript; see scripts/seo.mjs.) */
export function usePageMeta({ title, description, jsonLd }) {
  useEffect(() => {
    document.title = title
    const url = window.location.origin + window.location.pathname
    setTag('meta[name="description"]', 'content', description, { tag: 'meta', attrs: { name: 'description' } })
    setTag('meta[property="og:title"]', 'content', title, { tag: 'meta', attrs: { property: 'og:title' } })
    setTag('meta[property="og:description"]', 'content', description, { tag: 'meta', attrs: { property: 'og:description' } })
    setTag('meta[property="og:url"]', 'content', url, { tag: 'meta', attrs: { property: 'og:url' } })
    setTag('meta[name="twitter:title"]', 'content', title, { tag: 'meta', attrs: { name: 'twitter:title' } })
    setTag('meta[name="twitter:description"]', 'content', description, { tag: 'meta', attrs: { name: 'twitter:description' } })
    setTag('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } })
  }, [title, description])

  useEffect(() => {
    if (!jsonLd) return undefined
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.dataset.page = 'true'
    el.textContent = JSON.stringify(jsonLd)
    document.head.appendChild(el)
    return () => el.remove()
  }, [jsonLd])
}

/** The few numbers about a subject that titles and descriptions mention. */
export const subjectStats = (s) => ({ name: s.name, description: s.description, topics: s.theory.topics.length, programs: s.programs.length, questions: s.quiz.length })
