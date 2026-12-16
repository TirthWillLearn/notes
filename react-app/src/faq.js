import { ACADEMY } from './academy.js'

/** FAQ content. `stats` = { subjects: ['Python', ...], quizQuestions: 25 } so the answers always match the site.
 *  Plain text only (it is also written into the page's search-engine data). */
export function faqGroups(stats) {
  const list = stats.subjects.join(', ').replace(/, ([^,]*)$/, ' and $1')
  return [
    {
      title: 'About the study material',
      items: [
        { q: 'Is the study material really free?', a: 'Yes. All the notes, programs, quizzes and the code playground on this website are free for everyone.' },
        { q: 'Do I need to create an account?', a: 'No. There is nothing to sign up for. The site remembers which topics you have opened, but only on the device you are using.' },
        { q: 'Which subjects can I study here?', a: `${list}. Each subject has notes, solved programs and a quiz.` },
        { q: 'Can I run the code in my browser?', a: 'Yes, for Python, JavaScript, HTML and CSS: press the Try it button on an example, or open the Playground. Nothing is installed and your code is not sent anywhere. The first Python run needs an internet connection to load the Python engine. Java, PHP and SQL examples can be read and copied, but not run in the browser.' },
        { q: 'How do the quizzes work?', a: `Each subject has ${stats.quizQuestions} questions at easy, medium and hard levels, with 30 seconds per question. In practice mode you see the correct answer and an explanation after every question. The Final Test mixes all the questions in a random order, shows no hints until the end, and needs 60% to pass.` },
        { q: 'How do I find a topic quickly?', a: 'Use the search box at the top of every page (or press Ctrl + K, or Cmd + K on a Mac). It searches the notes, the programs and the quizzes, and highlights the matching words on the page it opens.' },
        { q: 'Does the website have a dark mode?', a: 'Yes. The site opens in light mode. Use the sun or moon button in the top bar to switch, and it remembers your choice.' },
        { q: 'I found a mistake. How can I report it?', a: `Please email us at ${ACADEMY.email} with the page address and what looks wrong. We will fix it.` },
      ],
    },
    {
      title: `About ${ACADEMY.name}`,
      items: [
        { q: 'Where is the academy?', a: `${ACADEMY.address}.` },
        { q: 'What are your timings?', a: `${ACADEMY.hours.join('. ')}.` },
        { q: 'How can I ask about classes, batches and fees?', a: `Call us on ${ACADEMY.phoneLabel}, email ${ACADEMY.email}, or visit us at the address above during opening hours. Batches, timings and fees can change, so please ask us for the current details.` },
        { q: 'Which subjects are covered in classes?', a: `The subjects on this website are ${list}. Please call or visit to confirm which classes and batches are running right now.` },
      ],
    },
  ]
}
