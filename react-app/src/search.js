import { subjects } from './subjects.js'

// ---------- text helpers ----------
const ENT = [[/&nbsp;/g, ' '], [/&lt;/g, '<'], [/&gt;/g, '>'], [/&quot;/g, '"'], [/&#39;/g, "'"], [/&amp;/g, '&']]
const plain = (html) => ENT.reduce((t, [re, r]) => t.replace(re, r), html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const MIN = 2

/** Split a query into search words (lowercase, de-duplicated, min length 2). */
export function toWords(query) {
  return [...new Set(String(query || '').toLowerCase().split(/\s+/).filter((w) => w.length >= MIN))]
}

// ---------- index (built once, on first search) ----------
let index
function build() {
  const out = []
  for (const s of subjects) {
    out.push({ type: 'Subject', subject: s.name, title: s.card, body: s.description, heads: '', to: `/${s.slug}` })
    for (const t of s.theory.topics) {
      const heads = []
      const parts = t.segments.map((seg) => {
        if (seg.t === 'code') return seg.code
        for (const m of seg.v.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/g)) heads.push(plain(m[1]))
        return plain(seg.v)
      })
      out.push({ type: 'Theory', subject: s.name, title: t.label.trim(), body: parts.join(' \n '), heads: heads.join(' | '), to: `/${s.slug}/theory/${t.id}` })
    }
    for (const p of s.programs) {
      out.push({ type: 'Program', subject: s.name, title: `${p.num}. ${p.title}`, body: `${p.question || ''} ${p.solution}`, heads: '', to: `/${s.slug}/programs/${p.num}` })
    }
    out.push({ type: 'Quiz', subject: s.name, title: `${s.name} Quiz`, body: s.quiz.map((q) => q.question).join(' '), heads: '', to: `/${s.slug}/quiz` })
  }
  for (const d of out) { d.tl = d.title.toLowerCase(); d.hl = d.heads.toLowerCase(); d.bl = d.body.toLowerCase(); d.sl = d.subject.toLowerCase() }
  return out
}

const TYPE_BONUS = { Subject: 6, Theory: 4, Program: 2, Quiz: 0 }

function countIn(hay, w, cap) {
  let n = 0, i = hay.indexOf(w)
  while (i !== -1 && n < cap) { n++; i = hay.indexOf(w, i + w.length) }
  return n
}

function snippet(d, words) {
  let pos = -1
  for (const w of words) { const i = d.bl.indexOf(w); if (i !== -1 && (pos === -1 || i < pos)) pos = i }
  if (pos === -1) return d.type === 'Subject' ? d.body : ''
  let start = Math.max(0, pos - 55)
  let end = Math.min(d.body.length, pos + 120)
  if (start > 0) { const sp = d.body.indexOf(' ', start); if (sp !== -1 && sp < pos) start = sp + 1 }
  if (end < d.body.length) { const sp = d.body.lastIndexOf(' ', end); if (sp > pos) end = sp }
  return `${start > 0 ? '…' : ''}${d.body.slice(start, end).replace(/\s+/g, ' ').trim()}${end < d.body.length ? '…' : ''}`
}

/**
 * Full-text search over titles, section headings and body text (theory notes, code, programs, quizzes).
 * Every word must appear somewhere in the page. Returns ranked results with a snippet and the words to highlight.
 */
export function search(query, limit = 8) {
  const words = toWords(query)
  if (!words.length) return []
  index ||= build()
  const results = []
  for (const d of index) {
    let score = 0, ok = true
    for (const w of words) {
      const inTitle = d.tl.includes(w), inHead = d.hl.includes(w), body = countIn(d.bl, w, 8), inSubject = d.sl.includes(w)
      if (!inTitle && !inHead && !body && !inSubject) { ok = false; break }
      score += (inTitle ? 60 + (d.tl.startsWith(w) ? 25 : 0) : 0) + (inHead ? 20 : 0) + body * 2 + (inSubject ? 4 : 0)
    }
    if (ok) results.push({ d, score: score + TYPE_BONUS[d.type] })
  }
  results.sort((a, b) => b.score - a.score)
  const q = encodeURIComponent(words.join(' '))
  return results.slice(0, limit).map(({ d }) => ({
    type: d.type, subject: d.subject, title: d.title, words,
    snippet: snippet(d, words),
    to: d.type === 'Subject' || d.type === 'Quiz' ? d.to : `${d.to}?q=${q}`,
  }))
}
