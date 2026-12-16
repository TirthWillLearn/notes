// Runs SQL in the browser with SQLite compiled to WebAssembly (sql.js). Loaded only when a challenge page opens.
let ready
function load() {
  if (!ready) {
    ready = Promise.all([import('sql.js/dist/sql-wasm-browser.js'), import('sql.js/dist/sql-wasm-browser.wasm?url')])
      .then(([mod, wasm]) => (mod.default || mod)({ locateFile: () => wasm.default }))
  }
  return ready
}

/** Runs `sql` on a fresh database built from `setup`. Returns { columns, rows } of the last statement that returns rows, or { error }. */
export async function runSql(setup, sql) {
  const SQL = await load()
  const db = new SQL.Database()
  try {
    db.exec(setup)
    const sets = db.exec(sql)
    const last = sets[sets.length - 1]
    return last ? { columns: last.columns, rows: last.values } : { columns: [], rows: [] }
  } catch (e) {
    return { error: String(e.message || e).replace(/^Error:\s*/, '') }
  } finally {
    db.close()
  }
}

const norm = (v) => (v === null || v === undefined ? 'NULL' : String(v))
const same = (a, b) => {
  const x = norm(a), y = norm(b)
  if (x === y) return true
  const n = Number(x), m = Number(y)
  return x !== '' && y !== '' && !Number.isNaN(n) && !Number.isNaN(m) && Math.abs(n - m) < 1e-9
}

/** Compares a student's result with the expected one. Row order only matters when the solution sorts its rows. */
export function compare(got, want, ordered) {
  if (got.columns.length !== want.columns.length) return `Your result has ${got.columns.length} column${got.columns.length === 1 ? '' : 's'}, but it should have ${want.columns.length}.`
  if (got.rows.length !== want.rows.length) return `Your result has ${got.rows.length} row${got.rows.length === 1 ? '' : 's'}, but it should have ${want.rows.length}.`
  const key = (r) => r.map(norm).join('\u0001')
  const eq = (r, s) => r.every((v, i) => same(v, s[i]))
  if (ordered) {
    for (let i = 0; i < want.rows.length; i++) if (!eq(got.rows[i], want.rows[i])) return `Row ${i + 1} is not what we expected. Check the order and the values.`
    return null
  }
  const pool = got.rows.slice()
  for (const w of want.rows) {
    const at = pool.findIndex((g) => eq(g, w) || key(g) === key(w))
    if (at < 0) return 'The values in your rows are not what we expected. Check your conditions.'
    pool.splice(at, 1)
  }
  return null
}
