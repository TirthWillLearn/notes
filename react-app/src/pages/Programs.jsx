import { useEffect, useMemo, useState } from 'react'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { getSubject } from '../subjects.js'
import CodeBlock from '../components/CodeBlock.jsx'
import OutputPanel from '../components/OutputPanel.jsx'
import SubjectHeader from '../components/SubjectHeader.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import ListSidebar from '../components/ListSidebar.jsx'
import PrevNext from '../components/PrevNext.jsx'
import { CloseIcon, ListIcon } from '../components/icons.jsx'
import MatchBar from '../components/MatchBar.jsx'
import { Highlight, wordsFrom } from '../components/Highlight.jsx'
import { usePageMeta, subjectStats } from '../usePageMeta.js'
import { META } from '../seoText.js'

const LANG = { python: 'Python', mysql: 'SQL', java: 'Java', php: 'PHP', advjava: 'Java', html: 'HTML', css: 'HTML', javascript: 'JavaScript' }

export default function Programs() {
  const { slug, num } = useParams()
  const s = getSubject(slug)
  const [drawer, setDrawer] = useState(false)
  const [params, setParams] = useSearchParams()
  const words = useMemo(() => wordsFrom(params.get('q')), [params])
  useEffect(() => {
    if (!words.length) return
    const t = setTimeout(() => document.querySelector('article mark.search-hit')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150)
    return () => clearTimeout(t)
  }, [num, slug, words])
  const prog = s && num ? s.programs.find((x) => String(x.num) === num) : null
  usePageMeta(!s ? META.home() : prog ? META.program(subjectStats(s), prog) : META.subjectPrograms(subjectStats(s)))
  if (!s) return <Navigate to="/" replace />
  const list = s.programs
  const idx = num ? list.findIndex((p) => String(p.num) === num) : 0
  if (idx < 0) return <Navigate to={`/${slug}/programs`} replace />
  const p = list[idx]
  const link = (x) => ({ to: `/${slug}/programs/${x.num}`, label: `${x.num}. ${x.title}` })
  const items = list.map((x) => ({ key: x.num, label: x.title, to: `/${slug}/programs/${x.num}`, active: x.num === p.num }))

  return (
    <>
      <SubjectHeader subject={s} />
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="flex items-center justify-between">
          <Breadcrumbs items={[{ label: s.name, to: `/${slug}` }, { label: 'Programs', to: `/${slug}/programs` }, { label: `Program ${p.num}` }]} />
          <button type="button" onClick={() => setDrawer(true)} className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-brand-700 lg:hidden"><ListIcon size={16} />Programs</button>
        </div>
        <div className="grid items-start gap-6 pb-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          {drawer && <div className="fixed inset-0 z-[1500] bg-ink/40 lg:hidden" onClick={() => setDrawer(false)} />}
          <aside className={`${drawer ? 'fixed inset-y-0 left-0 z-[1600] w-[310px] bg-white p-3 shadow-pop' : 'hidden'} lg:sticky lg:top-20 lg:z-0 lg:block lg:max-h-[calc(100vh-6rem)] lg:w-auto lg:bg-transparent lg:p-0 lg:shadow-none`}>
            {drawer && <button type="button" onClick={() => setDrawer(false)} aria-label="Close programs" className="mb-2 ml-auto grid size-9 place-items-center rounded-lg hover:bg-brand-50 lg:hidden"><CloseIcon /></button>}
            <div className={drawer ? 'max-h-[calc(100vh-5rem)] overflow-y-auto' : 'max-h-[inherit] overflow-y-auto'}>
              <ListSidebar title={`${s.name} Programs`} subtitle={`${list.length} programs`} items={items} onNavigate={() => setDrawer(false)} />
            </div>
          </aside>

          <article className="min-w-0 rounded-xl border border-line bg-white p-5 shadow-card sm:p-8">
            <MatchBar words={words} onClear={() => setParams({}, { replace: true })} />
            <span className="inline-block rounded-full bg-gold-100 px-3 py-1 text-xs font-bold text-brand-900">Program {p.num} of {list.length}</span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"><Highlight text={p.title} words={words} /></h1>
            {p.question && (
              <div className="mt-5 rounded-lg border border-brand-100 border-l-4 border-l-gold-500 bg-brand-50 px-4 py-3.5">
                <div className="text-xs font-bold uppercase tracking-wider text-muted">Problem</div>
                <p className="mt-1 leading-relaxed text-slate-700"><Highlight text={p.question} words={words} /></p>
              </div>
            )}
            <h2 className="mt-7 text-lg font-bold text-ink">Solution</h2>
            <CodeBlock key={`${slug}-${p.num}`} code={p.solution} lang={LANG[slug]} words={words} />
            <OutputPanel output={p.output} code={p.solution} />
            <PrevNext kind="program" prev={idx > 0 ? link(list[idx - 1]) : null} next={idx < list.length - 1 ? link(list[idx + 1]) : null} />
          </article>
        </div>
      </div>
    </>
  )
}
