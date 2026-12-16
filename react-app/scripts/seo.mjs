// Runs after `vite build` (see the "build" script in package.json).
// Writes search-engine and share-preview data into the built site:
//   - one HTML file per page (dist/<path>/index.html) with that page's own title, description and share tags,
//     so Google, WhatsApp and Instagram see the right text even though they do not run JavaScript
//   - dist/sitemap.xml and dist/robots.txt
// The site address comes from SITE_URL, or from Vercel's VERCEL_PROJECT_PRODUCTION_URL. Without one, the
// parts that need a full address (sitemap, canonical links, share image) are skipped.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ACADEMY } from '../src/academy.js'
import { META, SITE_NAME } from '../src/seoText.js'
import { faqGroups } from '../src/faq.js'
import { SUBJECT_LIST } from '../src/subjectList.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const base = process.env.VERCEL ? '/' : '/notes/'
const site = (process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '')).replace(/\/+$/, '')
const abs = (p) => `${site}${base}${p.replace(/^\/+/, '')}`.replace(/\/+$/, '') || site

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c')
const readJson = (f) => JSON.parse(fs.readFileSync(path.join(root, 'src/data', f), 'utf8'))

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const stripped = template
  .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
  .replace(/<meta\b[^>]*\bdata-seo\b[^>]*>\s*/gi, '')
  .replace(/<link\b[^>]*\bdata-seo\b[^>]*>\s*/gi, '')
  .replace(/<script\b[^>]*\bdata-seo\b[^>]*>[\s\S]*?<\/script>\s*/gi, '')

const organization = () => ({
  '@context': 'https://schema.org',
  '@type': ['EducationalOrganization', 'LocalBusiness'],
  name: ACADEMY.name,
  ...(site ? { url: `${site}${base}`.replace(/\/+$/, '/'), image: abs('og-image.jpg') } : {}),
  telephone: ACADEMY.phoneE164,
  email: ACADEMY.email,
  address: { '@type': 'PostalAddress', ...ACADEMY.addressParts },
  openingHoursSpecification: ACADEMY.hoursSpec.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes })),
})

// ---- every page of the site ----
const pages = []
const add = (route, meta, extra = {}) => pages.push({ route, ...meta, ...extra })
const subjects = SUBJECT_LIST.map((m) => {
  const theory = readJson(`${m.slug}/theory.json`)
  const programs = readJson(`${m.slug}/programs.json`)
  const quiz = readJson(`${m.slug}/quiz.json`)
  return { ...m, topicList: theory.topics, programList: programs, stats: { name: m.name, description: m.description, topics: theory.topics.length, programs: programs.length, questions: quiz.length } }
})

add('/', META.home(), { org: true })
add('/notes', META.notes())
add('/programs', META.programs())
add('/quiz', META.quiz())
add('/playground', META.playground())
add('/about', META.about(), { org: true })
add('/classes', META.classes(), { org: true })
const faq = faqGroups({ subjects: subjects.map((s) => s.name), quizQuestions: subjects[0].stats.questions })
add('/faq', META.faq(), { jsonLd: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.flatMap((g) => g.items).map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })) } })
for (const s of subjects) {
  add(`/${s.slug}`, META.subject(s.stats))
  add(`/${s.slug}/theory`, META.subjectNotes(s.stats))
  for (const t of s.topicList) add(`/${s.slug}/theory/${t.id}`, META.topic(s.stats, t))
  add(`/${s.slug}/programs`, META.subjectPrograms(s.stats))
  for (const p of s.programList) add(`/${s.slug}/programs/${p.num}`, META.program(s.stats, p))
  add(`/${s.slug}/quiz`, META.subjectQuiz(s.stats))
}

// ---- write the HTML files ----
const headFor = (p) => {
  const url = site ? abs(p.route) : ''
  const image = site ? abs('og-image.jpg') : ''
  const tags = [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" data-seo>`,
    url && `<link rel="canonical" href="${esc(url)}" data-seo>`,
    `<meta property="og:type" content="website" data-seo>`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" data-seo>`,
    `<meta property="og:title" content="${esc(p.title)}" data-seo>`,
    `<meta property="og:description" content="${esc(p.description)}" data-seo>`,
    url && `<meta property="og:url" content="${esc(url)}" data-seo>`,
    image && `<meta property="og:image" content="${esc(image)}" data-seo>`,
    image && `<meta property="og:image:width" content="1200" data-seo>`,
    image && `<meta property="og:image:height" content="630" data-seo>`,
    image && `<meta property="og:image:alt" content="${esc(SITE_NAME)}" data-seo>`,
    `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}" data-seo>`,
    `<meta name="twitter:title" content="${esc(p.title)}" data-seo>`,
    `<meta name="twitter:description" content="${esc(p.description)}" data-seo>`,
    image && `<meta name="twitter:image" content="${esc(image)}" data-seo>`,
    p.org && `<script type="application/ld+json" data-seo>${json(organization())}</script>`,
    p.jsonLd && `<script type="application/ld+json" data-seo>${json(p.jsonLd)}</script>`,
  ].filter(Boolean)
  return tags.map((t) => `    ${t}`).join('\n') + '\n'
}

let written = 0
for (const p of pages) {
  const html = stripped.replace('</head>', `${headFor(p)}  </head>`)
  const file = p.route === '/' ? path.join(dist, 'index.html') : path.join(dist, p.route, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, html)
  written++
}

// ---- sitemap.xml and robots.txt ----
const today = new Date().toISOString().slice(0, 10)
if (site) {
  const urls = pages.map((p) => `  <url><loc>${esc(abs(p.route) + (p.route === '/' ? '/' : ''))}</loc><lastmod>${today}</lastmod></url>`).join('\n')
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
}
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}${base}sitemap.xml\n` : ''}`)

console.log(`seo: wrote ${written} pages${site ? `, sitemap.xml and robots.txt for ${site}` : ' and robots.txt'}`)
if (!site) console.log('seo: no site address known, so sitemap.xml, canonical links and the share image were skipped. Set SITE_URL (for example https://your-site.vercel.app) to include them.')
