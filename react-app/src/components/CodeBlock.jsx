import { useState } from 'react'

export default function CodeBlock({ code, lang }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(code) } catch { /* clipboard blocked */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <div className="mt-5">
      <div className="flex items-center justify-between rounded-t-[9px] bg-[#171b24] px-[15px] py-[10px] text-[13px] text-[#aeb6c5]">
        <span>{lang}</span>
        <button type="button" onClick={copy} className="rounded-md bg-[#292f3c] px-[11px] py-1.5 text-xs text-[#dce1ea] transition hover:bg-[#3a4252]">
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      <div className="overflow-x-auto rounded-b-[9px] bg-[#1e2430] p-[15px] sm:p-5 shadow-[0_8px_20px_rgba(20,25,35,0.12)]">
        <pre className="m-0 whitespace-pre font-mono text-[13px] sm:text-[15px] leading-[1.7] text-[#e6eaf0]">{code}</pre>
      </div>
    </div>
  )
}
