import SqlTable from './SqlTable.jsx'
import Preview from './Preview.jsx'

export default function OutputPanel({ output, code }) {
  return (
    <div className="my-5">
      <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-muted">Output</div>
      {output.type === 'preview' ? <Preview code={code} title="Program output" minHeight={120} />
        : output.type === 'table'
        ? <SqlTable headers={output.headers} rows={output.rows} />
        : <div className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-line border-l-[3px] border-l-brand-500 bg-slate-50 px-[18px] py-3.5 font-mono text-sm leading-[1.7] text-ink">{output.text}</div>}
    </div>
  )
}
