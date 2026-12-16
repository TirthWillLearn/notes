// Tiny dependency-free syntax highlighter. Returns lines of tokens: [[{t, c}], ...]
const KW = new Set(`abstract and as assert async await boolean break byte case catch char class const continue def default del do double elif else enum except extends false final finally float for foreach from function global goto if implements import in instanceof int interface is lambda long namespace native new nonlocal none not null or package pass print private protected public raise require return self short static super switch synchronized this throw throws transient true try var void volatile while with yield echo isset unset array list use trait fn match
select insert into values update set delete create drop alter table database databases index view where group by order having limit offset join inner left right outer full cross on union distinct as and or not null like between exists primary key foreign references default auto_increment unique check show use describe desc asc count sum avg min max truncate begin commit rollback grant revoke procedure trigger
True False None`.split(/\s+/))

const COMMENTS = {
  python: /^#[^\n]*/, bash: /^#[^\n]*/, sql: /^(--|#)[^\n]*|^\/\*[\s\S]*?\*\//, mysql: /^(--|#)[^\n]*|^\/\*[\s\S]*?\*\//,
  php: /^(\/\/|#)[^\n]*|^\/\*[\s\S]*?\*\//, html: /^<!--[\s\S]*?-->/, xml: /^<!--[\s\S]*?-->/,
}
const DEFAULT_COMMENT = /^\/\/[^\n]*|^\/\*[\s\S]*?\*\//

export function highlight(code, lang = '') {
  const l = String(lang).toLowerCase()
  const comment = COMMENTS[l] || DEFAULT_COMMENT
  const sqlish = l === 'sql' || l === 'mysql'
  const tokens = []
  let i = 0
  const push = (t, c) => tokens.push({ t, c })
  while (i < code.length) {
    const rest = code.slice(i)
    let m
    if ((m = comment.exec(rest))) { push(m[0], 'comment'); i += m[0].length; continue }
    if ((m = /^("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)/.exec(rest))) { push(m[0], 'string'); i += m[0].length; continue }
    if ((m = /^\d+(\.\d+)?/.exec(rest)) && !/\w/.test(code[i - 1] || '')) { push(m[0], 'number'); i += m[0].length; continue }
    if ((m = /^\$?[A-Za-z_][A-Za-z0-9_]*/.exec(rest))) {
      const w = m[0]
      const next = rest[w.length]
      const isKw = KW.has(sqlish ? w.toLowerCase() : w) && !(l === 'php' && w.startsWith('$'))
      push(w, isKw ? 'keyword' : next === '(' ? 'function' : w.startsWith('$') ? 'variable' : null)
      i += w.length; continue
    }
    push(rest[0], null); i += 1
  }
  // split into lines
  const lines = [[]]
  for (const tok of tokens) {
    const parts = tok.t.split('\n')
    parts.forEach((p, idx) => {
      if (idx > 0) lines.push([])
      if (p) lines[lines.length - 1].push({ t: p, c: tok.c })
    })
  }
  return lines
}
