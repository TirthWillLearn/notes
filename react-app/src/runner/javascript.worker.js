// Runs JavaScript in a Web Worker: no access to the page, and it can be stopped by terminating the worker.
const fmt = (v) => {
  if (typeof v === 'string') return v
  if (typeof v === 'function') return String(v)
  try {
    if (typeof v !== 'object' || v === null) return String(v)
    const compact = JSON.stringify(v)
    return compact.length <= 72 ? compact : JSON.stringify(v, null, 2)
  } catch { return String(v) }
}
const send = (type) => (...a) => postMessage({ type, text: a.map(fmt).join(' ') + '\n' })
console.log = console.info = console.debug = send('out')
console.warn = console.error = send('err')

onmessage = async ({ data }) => {
  if (data.type !== 'run') return
  postMessage({ type: 'started' })
  const t0 = performance.now()
  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor
    await new AsyncFunction(data.code)()
    postMessage({ type: 'done', ms: Math.round(performance.now() - t0) })
  } catch (e) {
    postMessage({ type: 'err', text: `${e?.name || 'Error'}: ${e?.message || e}\n` })
    postMessage({ type: 'done', ms: Math.round(performance.now() - t0), failed: true })
  }
}
