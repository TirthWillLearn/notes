export default function SqlTable({ headers, rows }) {
  return (
    <div className="overflow-x-auto rounded-lg shadow-sm">
      <table className="w-full border-collapse bg-white font-mono text-xs sm:text-sm">
        <thead>
          <tr>{headers.map((h, i) => <th key={i} className="whitespace-nowrap bg-gray-800 px-2.5 sm:px-3.5 py-[7px] sm:py-2.5 text-left font-bold text-white">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={`last:[&>td]:border-b-0 ${i % 2 ? 'bg-gray-50' : ''}`}>
              {r.map((c, j) => <td key={j} className="whitespace-nowrap border-b border-[#eee] px-2.5 sm:px-3.5 py-[7px] sm:py-[9px] text-[#222222]">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
