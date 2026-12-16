export default function SqlTable({ headers, rows }) {
  return (
    <div className="overflow-x-auto rounded-lg shadow-card">
      <table className="w-full border-collapse bg-white font-mono text-xs sm:text-sm">
        <thead>
          <tr>{headers.map((h, i) => <th key={i} className="whitespace-nowrap bg-brand-700 px-3 py-2.5 text-left font-bold text-white">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`last:[&>td]:border-b-0 ${i % 2 ? 'bg-slate-50' : ''}`}>
              {r.map((c, j) => <td key={j} className="whitespace-nowrap border-b border-slate-100 px-3 py-2 text-[#222]">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
