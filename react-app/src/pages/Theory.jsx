import { useEffect, useMemo, useState } from 'react'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { getSubject } from '../subjects.js'
import CodeBlock from '../components/CodeBlock.jsx'
import SubjectHeader from '../components/SubjectHeader.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import ListSidebar from '../components/ListSidebar.jsx'
import PrevNext from '../components/PrevNext.jsx'
import { useVisited } from '../components/useVisited.js'
import MatchBar from '../components/MatchBar.jsx'
import { highlightHtml, wordsFrom } from '../components/Highlight.jsx'
import { CloseIcon, ListIcon } from '../components/icons.jsx'
import { usePageMeta, subjectStats } from '../usePageMeta.js'
import { META } from '../seoText.js'

// Give every <h2> an id (for "On this page") and collect them.
function prepare(topic, words) {
  const headings = []
  let n = 0, codes = 0
  const segments = topic.segments.map((seg) => {
    if (seg.t === 'code') { codes++; return seg }
    const v = seg.v.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (_, attrs, inner) => {
      const id = `sec-${n++}`
      headings.push({ id, text: inner.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() })
      return `<h2${attrs} id="${id}">${inner}</h2>`
    })
    return { ...seg, v: highlightHtml(v, words) }
  })
  return { segments, headings, codes }
}

function OnThisPage({ headings }) {
  const [active, setActive] = useState(headings[0]?.id)
  useEffect(() => {
    setActive(headings[0]?.id)
    const els = headings.map((h) => document.getElementById(h.id)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting); if (v.length) setActive(v[0].target.id) }, { rootMargin: '-90px 0px -65% 0px' })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [headings])
  if (!headings.length) return null
  return (
    <div className="rounded-xl border border-line bg-white p-4 shadow-card">
      <div className="mb-3 font-bold text-ink">On This Page</div>
      <ul className="relative space-y-0.5 border-l border-line">
        {headings.map((h) => (
          <li key={h.id}>
            <button type="button" onClick={() => document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
              className={`-ml-px block w-full border-l-2 py-1.5 pl-3 text-left text-sm transition ${active === h.id ? 'border-gold-500 font-semibold text-brand-700' : 'border-transparent text-slate-600 hover:text-brand-600'}`}>{h.text}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Theory() {
  const { slug, topicId } = useParams()
  const s = getSubject(slug)
  const [drawer, setDrawer] = useState(false)
  const [visited, mark] = useVisited(slug)
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const words = useMemo(() => wordsFrom(q), [q])
  const topics = s?.theory.topics ?? []
  const idx = topicId ? topics.findIndex((t) => t.id === topicId) : 0
  const topic = topics[idx]
  const data = useMemo(() => (topic ? prepare(topic, words) : null), [topic, words])
  // jump to the first match when arriving from search
  useEffect(() => {
    if (!words.length) return
    const t = setTimeout(() => document.querySelector('article mark.search-hit')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150)
    return () => clearTimeout(t)
  }, [topic, words])
  useEffect(() => { if (topic) mark(topic.id) }, [topic, mark])
  usePageMeta(!s ? META.home() : topicId && topic ? META.topic(subjectStats(s), topic) : META.subjectNotes(subjectStats(s)))
  if (!s) return <Navigate to="/" replace />
  if (!topic) return <Navigate to={`/${slug}/theory`} replace />

  const link = (t) => ({ to: `/${slug}/theory/${t.id}`, label: t.label.trim() })
  const items = topics.map((t) => ({ key: t.id, label: t.label.trim(), to: `/${slug}/theory/${t.id}`, active: t.id === topic.id, visited: visited.includes(t.id) }))
  const done = Math.round((visited.filter((v) => topics.some((t) => t.id === v)).length / topics.length) * 100)

  return (
    <>
      <SubjectHeader subject={s} />
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <Breadcrumbs items={[{ label: s.name, to: `/${slug}` }, { label: 'Theory', to: `/${slug}/theory` }, { label: topic.label.trim() }]} />
          <button type="button" onClick={() => setDrawer(true)} className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-brand-700 lg:hidden"><ListIcon size={16} />Topics</button>
        </div>
        <div className="grid items-start gap-6 pb-6 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_260px]">
          {drawer && <div className="fixed inset-0 z-[1500] bg-ink/40 lg:hidden" onClick={() => setDrawer(false)} />}
          <aside className={`${drawer ? 'fixed inset-y-0 left-0 z-[1600] w-[300px] bg-white p-3 shadow-pop' : 'hidden'} lg:sticky lg:top-20 lg:z-0 lg:block lg:max-h-[calc(100vh-6rem)] lg:w-auto lg:bg-transparent lg:p-0 lg:shadow-none`}>
            {drawer && <button type="button" onClick={() => setDrawer(false)} aria-label="Close topics" className="mb-2 ml-auto grid size-9 place-items-center rounded-lg hover:bg-brand-50 lg:hidden"><CloseIcon /></button>}
            <div className={drawer ? 'max-h-[calc(100vh-5rem)] overflow-y-auto' : 'max-h-[inherit] overflow-y-auto'}>
              <ListSidebar title={`${s.name} Theory`} subtitle={`${topics.length} topics`} items={items} onNavigate={() => setDrawer(false)} />
            </div>
          </aside>

          <article className="min-w-0 rounded-xl border border-line bg-white p-5 shadow-card sm:p-8">
            <MatchBar words={words} onClear={() => setParams({}, { replace: true })} />
            <div className="theory-content">
              {data.segments.map((seg, i) => seg.t === 'code'
                ? <CodeBlock key={topic.id + i} code={seg.code} lang={seg.lang} words={words} />
                : <div key={topic.id + i} dangerouslySetInnerHTML={{ __html: seg.v }} />)}
            </div>
            <PrevNext prev={idx > 0 ? link(topics[idx - 1]) : null} next={idx < topics.length - 1 ? link(topics[idx + 1]) : null} />
          </article>

          <aside className="hidden space-y-4 xl:sticky xl:top-20 xl:block">
            <div className="rounded-xl border border-line bg-white p-4 shadow-card">
              <div className="flex items-center justify-between"><span className="font-bold text-ink">Your Progress</span><span className="text-sm font-bold text-brand-600">{done}% Complete</span></div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-100"><div className="h-full rounded-full bg-brand-600" style={{ width: `${done}%` }} /></div>
              <p className="mt-2 text-xs text-muted">Topics you have opened, saved in this browser.</p>
            </div>
            <OnThisPage headings={data.headings} />
            <div className="rounded-xl border border-line bg-white p-4 text-sm shadow-card">
              <div className="mb-2 font-bold text-ink">In This Topic</div>
              <div className="flex justify-between py-1 text-slate-600"><span>Sections</span><span className="font-semibold text-ink">{data.headings.length}</span></div>
              <div className="flex justify-between py-1 text-slate-600"><span>Code examples</span><span className="font-semibold text-ink">{data.codes}</span></div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
