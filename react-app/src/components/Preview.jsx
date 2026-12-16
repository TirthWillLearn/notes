import { useEffect, useMemo, useRef, useState } from 'react'

// Reports the page height to the parent so the frame can fit its content.
const HEIGHT_SCRIPT = `<script>(function(){var last=0;function send(){var b=document.body,h=document.documentElement;var v=Math.ceil(Math.max(h.getBoundingClientRect().height,b?b.getBoundingClientRect().bottom+(parseFloat(getComputedStyle(b).marginBottom)||0):0));if(v!==last){last=v;parent.postMessage({cca:'h',h:v},'*')}}
addEventListener('load',send);if(window.ResizeObserver){new ResizeObserver(send).observe(document.documentElement)}setInterval(send,400);send()})()<\/script>`

const BASE = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html{background:#fff}body{margin:0;padding:12px;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#172033;line-height:1.5}</style>'

/** Builds the document shown in the preview: a full page is used as it is, a fragment gets a small default page around it. */
export const toDocument = (code) => (/<html[\s>]|<!doctype/i.test(code) ? code + HEIGHT_SCRIPT : `<!doctype html><html><head>${BASE}</head><body>${code}</body></html>${HEIGHT_SCRIPT}`)

/** Shows HTML in a sandboxed frame: scripts run, but the frame cannot reach this site, its storage or open dialogs. */
export default function Preview({ code, title = 'Result', minHeight = 90, maxHeight = 520 }) {
  const frame = useRef(null)
  const [height, setHeight] = useState(minHeight)
  const doc = useMemo(() => toDocument(code), [code])

  useEffect(() => {
    const onMessage = (e) => {
      if (e.source === frame.current?.contentWindow && e.data?.cca === 'h') setHeight(Math.min(Math.max(e.data.h, minHeight), maxHeight))
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [minHeight, maxHeight])

  return (
    <iframe ref={frame} title={title} srcDoc={doc} sandbox="allow-scripts" loading="lazy" style={{ height }}
      className="block w-full rounded-lg border border-line bg-white" />
  )
}
