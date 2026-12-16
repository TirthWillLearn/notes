import { subjects } from './subjects.js'

let index
function build() {
  const out = []
  for (const s of subjects) {
    out.push({ type: 'Subject', subject: s.name, title: s.card, to: `/${s.slug}`, hay: `${s.name} ${s.card}`.toLowerCase() })
    for (const t of s.theory.topics) out.push({ type: 'Theory', subject: s.name, title: t.label.trim(), to: `/${s.slug}/theory/${t.id}`, hay: `${t.label} ${s.name}`.toLowerCase() })
    for (const p of s.programs) out.push({ type: 'Program', subject: s.name, title: `${p.num}. ${p.title}`, to: `/${s.slug}/programs/${p.num}`, hay: `${p.title} ${p.question || ''} ${s.name}`.toLowerCase() })
    out.push({ type: 'Quiz', subject: s.name, title: `${s.name} Quiz`, to: `/${s.slug}/quiz`, hay: `${s.name} quiz test`.toLowerCase() })
  }
  return out
}

const rank = { Subject: 0, Theory: 1, Program: 2, Quiz: 3 }

export function search(query, limit = 8) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  index ||= build()
  const words = q.split(/\s+/)
  return index
    .filter((e) => words.every((w) => e.hay.includes(w)))
    .map((e) => ({ e, score: (e.title.toLowerCase().startsWith(q) ? 0 : e.title.toLowerCase().includes(q) ? 1 : 2) * 10 + rank[e.type] }))
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map((x) => x.e)
}
