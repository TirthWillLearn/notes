// Titles and descriptions for every kind of page. Used by the pages (while browsing) and by scripts/seo.mjs
// (which writes the same text into the built HTML files for Google and for WhatsApp / Instagram previews).
// Plain JavaScript with no imports.
export const SITE_NAME = 'Cursor Computers Academy'

const clip = (text, max = 158) => {
  const t = String(text || '').replace(/\s+/g, ' ').trim()
  if (t.length <= max) return t
  const cut = t.slice(0, max - 1)
  return cut.slice(0, cut.lastIndexOf(' ') > 90 ? cut.lastIndexOf(' ') : cut.length).replace(/[,;:.\-–—]+$/, '') + '…'
}

export const plain = (html) => String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim()

/** Short description of a theory topic: its subtitle line, else its first paragraph. */
export function topicSummary(topic) {
  for (const seg of topic.segments || []) {
    if (seg.t !== 'html') continue
    const sub = /<div class="subtitle">([\s\S]*?)<\/div>/.exec(seg.v)
    if (sub) return plain(sub[1])
    const p = /<p>([\s\S]*?)<\/p>/.exec(seg.v)
    if (p) return plain(p[1])
  }
  return ''
}

// Adds " | Cursor Computers Academy" only while the title stays short enough for Google to show it all.
const brand = (main, max = 68) => (`${main} | ${SITE_NAME}`.length <= max ? `${main} | ${SITE_NAME}` : main)

export const META = {
  home: () => ({
    title: `${SITE_NAME} | Free Notes, Programs and Quizzes for Students`,
    description: 'Free notes, solved programs and quizzes with explanations for Python, Java, MySQL, PHP, HTML, CSS and JavaScript, plus a code playground. Bhayandar West.',
  }),
  notes: () => ({ title: `Study Notes for All Subjects | ${SITE_NAME}`, description: 'Clear, structured notes with examples for Python, MySQL, Core Java, PHP, Advanced Java, HTML, CSS and JavaScript. Free for every student.' }),
  programs: () => ({ title: `Solved Programs with Output | ${SITE_NAME}`, description: 'Practise 100 solved programs per subject with the expected output: Python, MySQL, Java, PHP, HTML, CSS and JavaScript. Edit and run them in your browser.' }),
  quiz: () => ({ title: `Online Quizzes with Explanations | ${SITE_NAME}`, description: 'Timed multiple-choice quizzes with explanations and a final test for every subject. Check how well you know Python, Java, SQL, PHP, HTML, CSS and JavaScript.' }),
  playground: () => ({ title: brand('Code Playground: Run Python, JavaScript, HTML and CSS'), description: 'Write and run Python, JavaScript, HTML and CSS in your browser. Nothing to install and no sign-up needed.' }),
  about: () => ({ title: `About ${SITE_NAME} | Computer Academy in Bhayandar West`, description: `About ${SITE_NAME}, a computer academy in Bhayandar West, Mira Bhayandar, and the free study material it shares with students.` }),
  classes: () => ({ title: `Classes and Subjects | ${SITE_NAME}`, description: `Subjects covered at ${SITE_NAME}, Bhayandar West: Python, Java, MySQL, PHP, HTML, CSS and JavaScript. Call or visit to ask about batches and fees.` }),
  faq: () => ({ title: `FAQ: Frequently Asked Questions | ${SITE_NAME}`, description: `Answers about the free study material, quizzes and code playground, and about timings, address and enquiries at ${SITE_NAME}.` }),
  subject: (s) => ({ title: brand(`${s.name} Tutorial: Notes, Programs and Quiz`), description: clip(`${s.description} ${s.topics} topics, ${s.programs} solved programs and a ${s.questions}-question quiz, free.`) }),
  subjectNotes: (s) => ({ title: brand(`${s.name} Notes: All ${s.topics} Topics`), description: clip(`Learn ${s.name} step by step with ${s.topics} topics, examples and output. ${s.description}`) }),
  topic: (s, t) => ({ title: brand(`${t.label.trim()} | ${s.name} Notes`), description: clip(topicSummary(t) ? `${topicSummary(t)} ${s.name} notes with examples.` : `${t.label.trim()}: ${s.name} notes with examples.`) }),
  subjectPrograms: (s) => ({ title: brand(`${s.name} Programs with Solutions and Output`), description: clip(`${s.programs} solved ${s.name} programs with the code and the expected output, from beginner to advanced.`) }),
  program: (s, p) => ({ title: brand(`${p.title} | ${s.name} Program ${p.num}`), description: clip(`${p.question || p.title} Solved ${s.name} program with the code and the expected output.`) }),
  subjectQuiz: (s) => ({ title: brand(`${s.name} Quiz: ${s.questions} Questions with Answers`), description: clip(`Test your ${s.name} knowledge with ${s.questions} multiple-choice questions at easy, medium and hard levels, with an explanation for every answer.`) }),
}
