// Tiny dependency-free syntax highlighter. Returns lines of tokens: [[{t, c}], ...]
const KW = new Set(`abstract and as assert async await boolean break byte case catch char class const continue def default del do double elif else enum except extends false final finally float for foreach from function global goto if implements import in instanceof int interface is lambda long namespace native new nonlocal none not null or package pass print private protected public raise require return self short static super switch synchronized this throw throws transient true try var void volatile while with yield echo isset unset array list use trait fn match
select insert into values update set delete create drop alter table database databases index view where group by order having limit offset join inner left right outer full cross on union distinct as and or not null like between exists primary key foreign references default auto_increment unique check show use describe desc asc count sum avg min max truncate begin commit rollback grant revoke procedure trigger
True False None`.split(/\s+/))

for (const w of ['let', 'typeof', 'undefined', 'of', 'export', 'debugger']) KW.add(w)

const COMMENTS = {
  python: /^#[^\n]*/, bash: /^#[^\n]*/, sql: /^(--|#)[^\n]*|^\/\*[\s\S]*?\*\//, mysql: /^(--|#)[^\n]*|^\/\*[\s\S]*?\*\//,
  php: /^(\/\/|#)[^\n]*|^\/\*[\s\S]*?\*\//, html: /^<!--[\s\S]*?-->/, xml: /^<!--[\s\S]*?-->/,
}
const DEFAULT_COMMENT = /^\/\/[^\n]*|^\/\*[\s\S]*?\*\//

function tokenizeCode(code, l) {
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
  return tokens
}

/** HTML / XML: tags, attributes, strings, comments, entities; <style> and <script> bodies get CSS / JavaScript colours. */
function tokenizeMarkup(code) {
  const tokens = []
  const push = (t, c = null) => { if (t) tokens.push({ t, c }) }
  let i = 0
  while (i < code.length) {
    const rest = code.slice(i)
    let m
    if ((m = /^<!--[\s\S]*?(-->|$)/.exec(rest))) { push(m[0], 'comment'); i += m[0].length; continue }
    if ((m = /^<![A-Za-z][^>]*>/.exec(rest))) { push(m[0], 'comment'); i += m[0].length; continue }
    if ((m = /^<(script|style)\b([^>]*)>([\s\S]*?)(<\/\1\s*>|$)/i.exec(rest))) {
      const [, name, attrs, body, close] = m
      push('<'); push(name, 'keyword'); tokenizeAttrs(attrs, push); push('>')
      tokens.push(...(name.toLowerCase() === 'style' ? tokenizeCss(body) : tokenizeCode(body, 'javascript')))
      if (close) { push('</'); push(name, 'keyword'); push(close.slice(2 + name.length)) }
      i += m[0].length; continue
    }
    if ((m = /^<(\/?)([A-Za-z][\w:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)(\/?>|$)/.exec(rest))) {
      push('<' + m[1]); push(m[2], 'keyword'); tokenizeAttrs(m[3], push); push(m[4])
      i += m[0].length; continue
    }
    if ((m = /^&#?\w+;/.exec(rest))) { push(m[0], 'number'); i += m[0].length; continue }
    m = /^[^<&]+|^[<&]/.exec(rest); push(m[0]); i += m[0].length
  }
  return tokens
}

function tokenizeAttrs(attrs, push) {
  const re = /("[^"]*"|'[^']*')|([^\s=<>"'/]+)|(\s+|[=/])/g
  let m
  while ((m = re.exec(attrs))) push(m[0], m[1] ? 'string' : m[2] ? 'function' : null)
}

/** CSS: selectors, properties, values, at-rules, comments. */
function tokenizeCss(code) {
  const tokens = []
  const push = (t, c = null) => tokens.push({ t, c })
  const stack = []    // 'rule' = declaration block, 'group' = @media / @keyframes ... holding more rules
  let group = false   // the at-rule seen before the next '{' holds rules, not declarations
  let inValue = false // after "property:" inside a rule
  let i = 0
  while (i < code.length) {
    const rest = code.slice(i)
    let m
    if ((m = /^\/\*[\s\S]*?(\*\/|$)/.exec(rest))) { push(m[0], 'comment'); i += m[0].length; continue }
    if ((m = /^("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/.exec(rest))) { push(m[0], 'string'); i += m[0].length; continue }
    const ch = rest[0]
    if (ch === '{') { stack.push(group ? 'group' : 'rule'); group = false; inValue = false; push(ch); i++; continue }
    if (ch === '}') { stack.pop(); inValue = false; push(ch); i++; continue }
    if (ch === ';') { inValue = false; group = false; push(ch); i++; continue }
    const inRule = stack[stack.length - 1] === 'rule'
    if (inRule && !inValue && (m = /^-{0,2}[A-Za-z_][-\w]*(?=\s*:(?!:))/.exec(rest)) && !/^\s*:\s*[\w-]+\s*[{,]/.test(rest.slice(m[0].length))) {
      push(m[0], 'function'); i += m[0].length; inValue = true; continue
    }
    if (inRule && inValue) {
      if ((m = /^#[0-9a-fA-F]{3,8}\b/.exec(rest))) { push(m[0], 'number'); i += m[0].length; continue }
      if ((m = /^-?(\d+\.?\d*|\.\d+)([a-zA-Z%]+)?/.exec(rest)) && !/[\w-]/.test(code[i - 1] || '')) { push(m[0], 'number'); i += m[0].length; continue }
      if ((m = /^!\s*important/i.exec(rest))) { push(m[0], 'keyword'); i += m[0].length; continue }
      if ((m = /^-{0,2}[A-Za-z_][-\w]*/.exec(rest))) { push(m[0], rest[m[0].length] === '(' ? 'function' : m[0].startsWith('--') ? 'variable' : null); i += m[0].length; continue }
    } else {
      if ((m = /^@[-\w]+/.exec(rest))) { group = /^@(media|supports|keyframes|-webkit-keyframes|container|layer|document)$/.test(m[0]); push(m[0], 'keyword'); i += m[0].length; continue }
      if ((m = /^-?(\d+\.?\d*|\.\d+)([a-zA-Z%]+)?/.exec(rest)) && !/[\w-]/.test(code[i - 1] || '')) { push(m[0], 'number'); i += m[0].length; continue }
      if ((m = /^[.#:]*-{0,2}[A-Za-z_][-\w]*|^[.#]-?\w+|^::?[-\w]+/.exec(rest))) { push(m[0], 'keyword'); i += m[0].length; continue }
    }
    push(ch); i++
  }
  return tokens
}

export function highlight(code, lang = '') {
  const l = String(lang).toLowerCase()
  const tokens = l === 'html' || l === 'xml' ? tokenizeMarkup(code) : l === 'css' ? tokenizeCss(code) : tokenizeCode(code, l)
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
