const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const re = (words) => new RegExp(`(${words.map(esc).join('|')})`, 'ig')

/** Renders text with every search word wrapped in <mark>. */
export function Highlight({ text, words }) {
  if (!words?.length || !text) return text
  return text.split(re(words)).map((part, i) =>
    i % 2 ? <mark key={i} className="search-hit rounded-sm bg-gold-400/55 px-px text-inherit">{part}</mark> : part)
}

/** Same for an HTML string: only text nodes are touched, never tags, attributes or entities. */
export function highlightHtml(html, words) {
  if (!words?.length) return html
  const r = re(words)
  return html.split(/(<[^>]+>|&[a-zA-Z#0-9]+;)/).map((chunk, i) =>
    i % 2 ? chunk : chunk.replace(r, '<mark class="search-hit">$1</mark>')).join('')
}

/** Query-string value -> list of words. */
export const wordsFrom = (q) => [...new Set(String(q || '').toLowerCase().split(/\s+/).filter((w) => w.length >= 2))]
