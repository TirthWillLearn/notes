import { useEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import CodeBlock from '../components/CodeBlock.jsx'
import { getSubject } from '../subjects.js'

export default function Theory() {
  const s = getSubject(useParams().slug)
  const [topicId, setTopicId] = useState(null)
  const [sideOpen, setSideOpen] = useState(false)
  const area = useRef(null)

  useEffect(() => { setTopicId(null); setSideOpen(false) }, [s?.slug])
  if (!s) return <Navigate to="/" replace />

  const topics = s.theory.topics
  const topic = topics.find((t) => t.id === topicId) || topics[0]
  const select = (id) => { setTopicId(id); setSideOpen(false); area.current?.scrollTo(0, 0); window.scrollTo(0, 0) }

  return (
    <div className="bg-[#f5f7fa] text-[#252a34]">
      <div className="sticky top-[45px] z-[100] flex h-[52px] items-center justify-between border-b border-[#e2e6ed] bg-white px-4 sm:px-[30px]">
        <span className="text-lg sm:text-xl font-bold">Coding Notes</span>
        <span className="hidden sm:block text-sm text-[#687386]">{s.name} Theory</span>
        <button type="button" onClick={() => setSideOpen(!sideOpen)} className="rounded-[7px] bg-[#eef0ff] px-3 py-2 text-[13px] font-semibold text-indigo-600 md:hidden">&#9776; Topics</button>
      </div>
      <div className="md:flex md:h-[calc(100vh-97px)]">
        {sideOpen && <div className="fixed inset-0 top-[97px] z-[150] bg-black/35 md:hidden" onClick={() => setSideOpen(false)} />}
        <aside className={`${sideOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:static top-[97px] bottom-0 left-0 z-[200] w-[280px] md:w-[18%] md:min-w-[150px] shrink-0 overflow-y-auto border-r border-[#e2e6ed] bg-white px-[15px] py-[22px] md:py-[25px] shadow-[5px_0_25px_rgba(0,0,0,0.12)] md:shadow-none transition-transform`}>
          <div className="mb-3 px-3 text-[13px] font-bold uppercase tracking-[0.7px] text-[#8a93a3]">{s.theory.sidebarTitle}</div>
          {topics.map((t) => (
            <button key={t.id} type="button" onClick={() => select(t.id)}
              className={`mb-1 w-full rounded-lg px-3.5 py-3 text-left text-sm transition hover:bg-[#f3f4ff] hover:text-indigo-600 ${t.id === topic.id ? 'bg-[#eef0ff] text-indigo-600' : 'text-[#505866]'}`}>
              {t.label}
            </button>
          ))}
        </aside>
        <div ref={area} className="flex-1 overflow-y-auto px-3 py-5 md:p-0.5">
          <div className="theory-content w-full rounded-[10px] md:rounded-[14px] border border-[#e2e6ed] bg-white px-5 py-7 md:p-[45px] shadow-[0_8px_30px_rgba(30,36,48,0.06)]">
            {topic.segments.map((seg, i) =>
              seg.t === 'code'
                ? <CodeBlock key={topic.id + i} code={seg.code} lang={seg.lang} />
                : <div key={topic.id + i} dangerouslySetInnerHTML={{ __html: seg.v }} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
