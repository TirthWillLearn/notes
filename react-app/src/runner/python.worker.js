// Runs Python in the browser with Pyodide (CPython compiled to WebAssembly).
// Lives in a Web Worker so an infinite loop can be stopped by terminating the worker.
const PYODIDE = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'
let pyodide
let stdinLines = []

async function boot() {
  postMessage({ type: 'status', text: 'Loading Python (first run only, ~10 MB)…' })
  importScripts(PYODIDE + 'pyodide.js')
  pyodide = await self.loadPyodide({ indexURL: PYODIDE })
  // Unbuffered writers: text (including input() prompts without a newline) appears immediately and nothing is left over between runs.
  const writer = (type) => {
    const dec = new TextDecoder()
    return { write: (buf) => { postMessage({ type, text: dec.decode(buf, { stream: true }) }); return buf.length }, isatty: false }
  }
  pyodide.setStdout(writer('out'))
  pyodide.setStderr(writer('err'))
  pyodide.setStdin({
    stdin: () => {
      if (!stdinLines.length) return undefined
      const line = stdinLines.shift()
      postMessage({ type: 'out', text: line + '\n' }) // show what was typed, like a terminal
      return line
    },
  })
}
const ready = boot().catch((e) => { postMessage({ type: 'fatal', text: 'Could not load the Python engine. Check your internet connection and try again.\n' + e }) })

// Keep only the part of a Python traceback that refers to the student's code.
function clean(msg) {
  const lines = String(msg).split('\n')
  const i = lines.findIndex((l) => l.includes('File "<exec>"'))
  const out = (i >= 0 ? ['Traceback (most recent call last):', ...lines.slice(i)] : lines).join('\n').trim()
  return out.replace(/File "<exec>"/g, 'File "main.py"')
}

onmessage = async ({ data }) => {
  if (data.type !== 'run') return
  await ready
  if (!pyodide) return
  stdinLines = data.stdin ? data.stdin.split('\n') : []
  postMessage({ type: 'status', text: '' })
  postMessage({ type: 'started' })
  const t0 = performance.now()
  try {
    const globals = pyodide.globals.get('dict')()
    await pyodide.runPythonAsync(data.code, { globals })
    globals.destroy()
    postMessage({ type: 'done', ms: Math.round(performance.now() - t0) })
  } catch (e) {
    let msg = clean(e.message || e)
    if (/EOFError/.test(msg)) msg += '\n\nTip: this program calls input(). Type the values it needs in the Input box (one per line) and run again.'
    postMessage({ type: 'err', text: msg + '\n' })
    postMessage({ type: 'done', ms: Math.round(performance.now() - t0), failed: true })
  }
}
