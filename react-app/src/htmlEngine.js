// Checks a student's HTML against a list of rules. Runs in the browser, no server needed.
// Rule: { msg, sel, count?, min?, text?, attrs?, has?, inc?, comment? }
//   sel   CSS selector the page must match          count / min  exact number, or at least (default 1)
//   text  the element's text must contain this       attrs  {name: exact value}   has [names]   inc {name: part}
const norm = (s) => (s || '').replace(/\s+/g, ' ').trim().toLowerCase()

export function checkHtml(code, rules) {
  const doc = new DOMParser().parseFromString(code, 'text/html')
  return rules.map((r) => {
    let found
    if (r.comment) {
      const out = []
      const walk = (n) => { for (const c of n.childNodes) { if (c.nodeType === 8) out.push(c); else walk(c) } }
      walk(doc)
      found = out.filter((c) => !r.text || norm(c.data).includes(norm(r.text)))
    } else {
      found = [...doc.querySelectorAll(r.sel)].filter((el) => {
        if (r.text && !norm(el.textContent).includes(norm(r.text))) return false
        if (r.attrs && !Object.entries(r.attrs).every(([k, v]) => norm(el.getAttribute(k)) === norm(v))) return false
        if (r.has && !r.has.every((k) => el.hasAttribute(k))) return false
        if (r.inc && !Object.entries(r.inc).every(([k, v]) => norm(el.getAttribute(k)).includes(norm(v)))) return false
        return true
      })
    }
    const pass = r.count != null ? found.length === r.count : found.length >= (r.min ?? 1)
    return { msg: r.msg, pass }
  })
}
