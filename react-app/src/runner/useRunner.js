import { useCallback, useEffect, useRef, useState } from 'react'

const MAX_OUTPUT = 200_000 // characters; stops a runaway print loop from freezing the page
const TIMEOUT_MS = 20_000  // programs running longer than this are stopped automatically
const LOAD_TIMEOUT_MS = 90_000

const make = {
  python: () => new Worker(new URL('./python.worker.js', import.meta.url)),
  javascript: () => new Worker(new URL('./javascript.worker.js', import.meta.url)),
}

/** Runs code for one language in a Web Worker. Stop = terminate the worker (a fresh one starts on the next run). */
export function useRunner(lang) {
  const worker = useRef(null)
  const timer = useRef(null)
  const [state, setState] = useState({ running: false, status: '', out: [], ms: null, failed: false })

  const kill = useCallback(() => {
    clearTimeout(timer.current)
    worker.current?.terminate()
    worker.current = null
  }, [])
  useEffect(() => kill, [kill])
  useEffect(() => { kill() }, [lang, kill])

  const timeout = useCallback((why) => {
    kill()
    setState((s) => ({ ...s, running: false, status: '', failed: true, out: [...s.out, { type: 'err', text: `\n[Stopped: ${why}]\n` }] }))
  }, [kill])

  const run = useCallback((code, stdin = '') => {
    if (!worker.current) {
      const w = make[lang]()
      w.onmessage = ({ data }) => {
        if (data.type === 'status') setState((s) => ({ ...s, status: data.text }))
        else if (data.type === 'started') { // the clock only runs while the student's code runs, not while Python downloads
          clearTimeout(timer.current)
          timer.current = setTimeout(() => timeout(`program ran for more than ${TIMEOUT_MS / 1000} seconds`), TIMEOUT_MS)
        }
        else if (data.type === 'out' || data.type === 'err') {
          setState((s) => {
            const used = s.out.reduce((n, o) => n + o.text.length, 0)
            if (used > MAX_OUTPUT) { kill(); return { ...s, running: false, out: [...s.out, { type: 'err', text: '\n[Output limit reached — program stopped]\n' }] } }
            return { ...s, out: [...s.out, { type: data.type, text: data.text }] }
          })
        } else if (data.type === 'fatal') { kill(); setState((s) => ({ ...s, running: false, status: '', out: [...s.out, { type: 'err', text: data.text }], failed: true })) }
        else if (data.type === 'done') { clearTimeout(timer.current); setState((s) => ({ ...s, running: false, status: '', ms: data.ms, failed: !!data.failed })) }
      }
      w.onerror = (e) => { kill(); setState((s) => ({ ...s, running: false, status: '', failed: true, out: [...s.out, { type: 'err', text: `${e.message || 'Worker error'}\n` }] })) }
      worker.current = w
    }
    setState({ running: true, status: '', out: [], ms: null, failed: false })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => timeout('the Python engine took too long to load'), LOAD_TIMEOUT_MS)
    worker.current.postMessage({ type: 'run', code, stdin })
  }, [lang, kill, timeout])

  const stop = useCallback(() => {
    kill()
    setState((s) => ({ ...s, running: false, status: '', failed: true, out: [...s.out, { type: 'err', text: '\n[Stopped]\n' }] }))
  }, [kill])

  const clear = useCallback(() => setState({ running: false, status: '', out: [], ms: null, failed: false }), [])
  return { ...state, run, stop, clear }
}
