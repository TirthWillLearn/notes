import { useEffect, useState } from 'react'
import CodeBlock from './CodeBlock.jsx'
import { runSql, compare } from '../sqlEngine.js'

function ResultTable({ result }) {
  if (!result.columns.length) return <p className="px-4 py-3 text-sm text-muted">Your statement ran, but it returned no rows to show.</p>
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse font-mono text-sm">
        <thead><tr>{result.columns.map((c, i) => <th key={i} className="whitespace-nowrap bg-brand-700 px-3 py-2 text-left font-semibold text-white">{c}</th>)}</tr></thead>
        <tbody>
          {result.rows.map((r, i) => <tr key={i} className={i % 2 ? 'bg-slate-50' : ''}>{r.map((v, j) => <td key={j} className="whitespace-nowrap border-b border-line px-3 py-2 text-ink">{v === null ? <span className="text-muted">NULL</span> : String(v)}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  )
}

/** One code challenge: instructions, an editor, a Check button, a Solution tab and the live result. */
export default function ChallengePanel({ topicLabel, challenge, db }) {
  const [tab, setTab] = useState('code')
  const [code, setCode] = useState('')
  const [state, setState] = useState(null) // { busy } | { error } | { result, problem }
  const [want, setWant] = useState(null)

  useEffect(() => { // expected result comes from really running the solution
    let off = false
    runSql(db, challenge.solution).then((r) => { if (!off) setWant(r) })
    return () => { off = true }
  }, [db, challenge])

  const check = async () => {
    setState({ busy: true })
    const got = await runSql(db, code)
    if (got.error) { setState({ error: got.error }); return }
    setState({ result: got, problem: want ? compare(got, want, /order\s+by/i.test(challenge.solution)) : 'Still loading the checker, try again.' })
  }

  const hint = want && !want.error ? `The result should show ${want.rows.length} row${want.rows.length === 1 ? '' : 's'} and ${want.columns.length} column${want.columns.length === 1 ? '' : 's'}.` : ''
  const ok = state?.result && !state.problem
  return (
    <div>
      <p className="eyebrow">Code challenge</p>
      <h1 className="page-title mt-2 !text-3xl">{topicLabel}</h1>
      <p className="page-lead">Test what you learned by writing a little SQL. Press Check code to run it on the sample tables.</p>

      <section className="card mt-6 p-5" aria-label="Instructions">
        <h2 className="section-title !text-base">Instructions</h2>
        <p className="mt-3 text-sm text-slate-700">Write the SQL in the editor that does the following:</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-[15px] text-slate-700 [&_code]:rounded [&_code]:bg-brand-50 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[13px] [&_code]:text-brand-700">
          {challenge.steps.map((s, i) => <li key={i} dangerouslySetInnerHTML={{ __html: s }} />)}
        </ol>
        {hint && <p className="mt-3 text-sm font-semibold text-ink">{hint}</p>}
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer font-medium text-brand-700">Show the sample tables</summary>
          <pre className="mt-2 max-h-56 overflow-auto rounded-lg border border-line bg-slate-50 p-3 font-mono text-xs text-ink">{db}</pre>
        </details>
      </section>

      <section className="mt-5 overflow-hidden rounded-xl border border-[#1b2a44] bg-[#0f1b2e]" aria-label="Editor">
        <div className="flex items-center gap-1 border-b border-white/10 px-3 py-2">
          {[['code', 'Code'], ['solution', 'Solution']].map(([k, l]) => (
            <button key={k} type="button" onClick={() => setTab(k)} aria-pressed={tab === k}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${tab === k ? 'bg-white/10 text-white' : 'text-[#9db0cc] hover:text-white'}`}>{l}</button>
          ))}
          {tab === 'code' && <button type="button" onClick={check} disabled={!code.trim() || state?.busy} className="btn btn-sm btn-primary ml-auto">{state?.busy ? 'Checking…' : 'Check code'}</button>}
        </div>
        {tab === 'code' ? (
          <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} autoCapitalize="off" autoCorrect="off" rows={7} aria-label="SQL editor"
            onKeyDown={(e) => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); if (code.trim()) check() } }}
            placeholder="-- Write your SQL statement here"
            className="block w-full resize-y bg-transparent px-4 py-3 font-mono text-[13px] leading-[1.75] text-[#e6edf8] outline-none placeholder:text-[#6f84a6] sm:text-sm" />
        ) : (
          <div className="p-3"><CodeBlock code={challenge.solution} lang="SQL" /><p className="px-1 pb-1 text-xs text-[#9db0cc]">Other correct queries are accepted too: we compare the result, not the exact wording.</p></div>
        )}
      </section>

      <section className="card mt-5 overflow-hidden" aria-label="Result" aria-live="polite">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <h2 className="section-title !text-base">Result</h2>
          {ok && <span className="rounded-md bg-green-100 px-2.5 py-1 text-sm font-semibold text-green-700">Correct</span>}
          {state?.result && state.problem && <span className="rounded-md bg-red-50 px-2.5 py-1 text-sm font-semibold text-red-700">Not yet</span>}
        </div>
        {!state && <p className="px-4 py-4 text-sm text-muted">Press <b className="text-ink">Check code</b> to see the result here.</p>}
        {state?.busy && <p className="px-4 py-4 text-sm text-muted">Running your query…</p>}
        {state?.error && <p className="px-4 py-4 font-mono text-sm text-red-700">{state.error}</p>}
        {state?.result && (
          <>
            {state.problem && <p className="border-b border-line bg-red-50 px-4 py-3 text-sm text-red-700">{state.problem} Try again, or open the Solution tab.</p>}
            {ok && <p className="border-b border-line bg-green-50 px-4 py-3 text-sm text-green-700">Well done. Your query returns exactly what the challenge asks for.</p>}
            <ResultTable result={state.result} />
          </>
        )}
      </section>
    </div>
  )
}
