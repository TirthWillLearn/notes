import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import SqlTable from '../components/SqlTable.jsx'
import { getSubject } from '../subjects.js'

function Program({ p, open, toggle }) {
  return (
    <div className="mb-3 overflow-hidden rounded-[10px] bg-white shadow-md">
      <button type="button" onClick={toggle} className="flex w-full items-center justify-between bg-white px-4 py-4 sm:px-5 sm:py-[18px] text-left text-[15px] sm:text-base font-bold transition hover:bg-[#f0f5ff]">
        <span>{p.num}. {p.title}</span>
        <span className={`text-lg transition-transform ${open ? 'rotate-180' : ''}`}>&#9660;</span>
      </button>
      {open && (
        <div className="border-t border-[#eee] px-4 pb-[18px] sm:px-5 sm:pb-5">
          {p.question && <div className="mb-[15px] mt-[18px] leading-relaxed"><strong className="text-gray-700">Question: </strong>{p.question}</div>}
          <strong className="mb-2 mt-[18px] block">Solution:</strong>
          <pre className="overflow-x-auto rounded-lg bg-[#1e1e1e] p-[18px] font-mono text-[13px] sm:text-sm leading-relaxed text-[#f8f8f2]">{p.solution}</pre>
          <div className="mt-[15px]">
            <strong>Output:</strong>
            {p.output.type === 'table'
              ? <div className="mt-2"><SqlTable headers={p.output.headers} rows={p.output.rows} /></div>
              : <div className="mt-2 whitespace-pre-wrap rounded-lg bg-gray-100 p-3.5 font-mono leading-normal">{p.output.text}</div>}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Programs() {
  const s = getSubject(useParams().slug)
  const [openSet, setOpenSet] = useState(() => new Set())
  const flip = (n) => setOpenSet((o) => { const x = new Set(o); x.has(n) ? x.delete(n) : x.add(n); return x })
  if (!s) return <Navigate to="/" replace />
  return (
    <>
      <main className="mx-auto mt-[35px] max-w-[950px] px-[15px]">
        <div className="mb-[30px] text-center">
          <h2 className="text-[21px] sm:text-[25px] font-bold text-gray-800">{s.programs.length} {s.name} Programs with Solutions</h2>
          <p className="mt-2 text-gray-500">Click on any program to view the question, solution and output.</p>
        </div>
        {s.programs.map((p) => (
          <Program key={s.slug + p.num} p={p} open={openSet.has(p.num)} toggle={() => flip(p.num)} />
        ))}
      </main>
      <Footer />
    </>
  )
}
