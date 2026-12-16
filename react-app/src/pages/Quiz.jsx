import { useCallback, useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import SubjectHeader from '../components/SubjectHeader.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { getSubject } from '../subjects.js'
import { usePageMeta, subjectStats } from '../usePageMeta.js'
import { META } from '../seoText.js'

const SECONDS = 30
const PASS = 60 // pass mark (%) for the final test
const LEVEL_LABEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard', all: 'All questions', final: 'Final test' }
const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const LABELS = ['A', 'B', 'C', 'D']
const btn = 'rounded-lg bg-brand-600 px-7 py-[13px] font-sans text-[15px] font-bold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-[#c7cad1]'

function QuizRunner({ subject, questions, mode, onRestart, onMenu }) {
  const exam = mode === 'final'
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null) // practice: chosen option index, -1 = timed out, null = unanswered
  const [sel, setSel] = useState(null) // exam: currently selected option (can still be changed)
  const [answers, setAnswers] = useState([])
  const [timeLeft, setTimeLeft] = useState(SECONDS)
  const [screen, setScreen] = useState('quiz') // quiz | result | review

  const q = questions[idx]
  const answered = !exam && picked !== null
  const last = idx === questions.length - 1

  const goNext = useCallback(() => {
    if (idx + 1 < questions.length) { setIdx(idx + 1); setPicked(null); setTimeLeft(SECONDS) }
    else setScreen('result')
  }, [idx, questions.length])

  // exam: record the answer and move on (also used when time runs out)
  const commit = useCallback((value) => {
    setAnswers((a) => [...a, value])
    if (value === q.answer) setScore((v) => v + 1)
    if (idx + 1 < questions.length) { setIdx(idx + 1); setSel(null); setTimeLeft(SECONDS) }
    else setScreen('result')
  }, [idx, q, questions.length])

  // countdown (stops once answered)
  useEffect(() => {
    if (screen !== 'quiz' || answered) return
    const t = setInterval(() => setTimeLeft((v) => v - 1), 1000)
    return () => clearInterval(t)
  }, [screen, answered, idx])

  // time ran out -> record it and reveal the correct answer with its explanation; the student presses Next when ready
  useEffect(() => {
    if (screen === 'quiz' && exam && timeLeft <= 0) { commit(sel ?? -1); return }
    if (screen === 'quiz' && !exam && !answered && timeLeft <= 0) {
      setPicked(-1)
      setAnswers((a) => [...a, -1])
    }
  }, [timeLeft, screen, answered, exam, sel, commit])

  const choose = (i) => {
    if (exam) { setSel(i); return }
    if (answered) return
    setPicked(i)
    setAnswers((a) => [...a, i])
    if (i === q.answer) setScore((s) => s + 1)
  }

  const restart = () => onRestart() // parent starts a fresh session (reshuffled for the final test)

  const optCls = (i) => {
    let c = 'flex items-center gap-3 rounded-lg border-2 px-3.5 py-3 sm:px-4 sm:py-3.5 text-sm sm:text-[15px] transition '
    if (exam) return c + (sel === i ? 'cursor-pointer border-brand-500 bg-brand-50' : 'cursor-pointer border-line bg-slate-50 hover:border-brand-400 hover:bg-brand-50')
    if (!answered) return c + 'cursor-pointer border-line bg-slate-50 hover:border-brand-400 hover:bg-brand-50'
    c += 'pointer-events-none cursor-not-allowed '
    if (i === q.answer) return c + 'border-green-500 bg-green-100'
    if (i === picked) return c + 'border-red-500 bg-red-50'
    return c + 'border-line bg-slate-50'
  }

  const pct = Math.round((score / questions.length) * 100)
  const passed = exam && pct >= PASS

  if (screen === 'result') {
    return (
      <div className="text-center">
        <div className="mb-2.5 text-5xl">{exam ? (passed ? '🏆' : '📘') : '🎉'}</div>
        <h2 className="mb-3 text-2xl font-bold text-ink">{exam ? (passed ? 'Congratulations, you passed!' : 'Not passed yet') : 'Quiz Completed!'}</h2>
        <div className="mb-1.5 text-lg text-slate-700">You got {score} out of {questions.length} correct!</div>
        <div className="my-[15px] mb-[10px] text-[34px] sm:text-[42px] font-bold text-brand-600">{pct}%</div>
        {exam && <p className="mx-auto mb-6 max-w-md text-sm text-muted">{passed ? `The pass mark is ${PASS}%. Well done!` : `The pass mark is ${PASS}%. Review your answers, then try again.`}</p>}
        <div className="flex flex-wrap justify-center gap-2.5">
          <button type="button" className={btn} onClick={restart}>Try Again</button>
          <button type="button" className={`${btn} !bg-gray-500 hover:!bg-gray-600`} onClick={() => setScreen('review')}>Review Answers</button>
          <button type="button" className={`${btn} !border !border-line !bg-transparent !text-brand-600 hover:!bg-brand-50`} onClick={onMenu}>Choose another level</button>
        </div>
      </div>
    )
  }

  if (screen === 'review') {
    return (
      <div>
        <h2 className="mb-5 text-center text-2xl font-bold">Review Your Answers</h2>
        {questions.map((rq, i) => {
          const ua = answers[i]
          const ok = ua === rq.answer
          return (
            <div key={i} className="mb-[15px] rounded-[10px] bg-white p-5 shadow-sm">
              <div className="mb-1.5 text-[13px] text-muted">Question {i + 1} of {questions.length}</div>
              <div className="mb-2.5 font-bold leading-normal">{rq.question}</div>
              {rq.options.map((o, j) => {
                const correct = j === rq.answer
                const wrong = j === ua && !ok
                return (
                  <div key={j} className={`py-1 text-sm ${correct ? 'text-green-600' : wrong ? 'text-red-600' : ''}`}>
                    {LABELS[j]}) {o}{correct ? ' ✓' : wrong ? ' ✗' : ''}
                  </div>
                )
              })}
              {ua === -1 && <div className="py-1 text-sm text-red-600">⏱ Time ran out</div>}
              {rq.explanation && <p className="mt-2.5 rounded-md border-l-4 border-gold-500 bg-brand-50 px-3 py-2 text-sm leading-relaxed text-slate-700"><strong className="text-brand-600">Why: </strong>{rq.explanation}</p>}
            </div>
          )
        })}
        <div className="mt-5 text-center"><button type="button" className={btn} onClick={() => setScreen('result')}>Back to Result</button></div>
      </div>
    )
  }

  const nextDisabled = exam ? sel === null : !answered
  return (
    <div>
      <div className="mb-5">
        <div className="mb-3 flex items-center justify-between text-xs font-semibold">
          <button type="button" onClick={onMenu} className="text-brand-600 hover:underline">← Change level</button>
          <span className={`rounded-full px-2.5 py-0.5 ${exam ? 'bg-gold-100 text-brand-900' : 'bg-brand-100 text-brand-700'}`}>{LEVEL_LABEL[mode]}</span>
        </div>
        <div className="mb-2 flex justify-between text-sm font-bold text-muted">
          <span>Question {idx + 1} of {questions.length}</span>
          <span className={`inline-flex items-center gap-1 ${timeLeft <= 10 ? 'text-red-600' : 'text-brand-600'}`}>⏱ {Math.max(timeLeft, 0)}s</span>
          {exam ? <span>Answered: {answers.length}</span> : <span>Score: {score}</span>}
        </div>
        <div className="h-2 w-full overflow-hidden rounded-[5px] bg-brand-100">
          <div className="h-full rounded-[5px] bg-brand-600 transition-[width] duration-300" style={{ width: `${(idx / questions.length) * 100}%` }} />
        </div>
      </div>
      <div className="my-5 text-[17px] sm:text-[19px] font-bold leading-normal text-ink">{q.question}</div>
      <div className="mb-7 flex flex-col gap-3">
        {q.options.map((o, i) => (
          <label key={i} className={optCls(i)}>
            <input type="radio" name="option" checked={exam ? sel === i : picked === i} onChange={() => choose(i)} disabled={answered} className="size-[17px] shrink-0 accent-brand-600" />
            <span>{o}</span>
          </label>
        ))}
      </div>
      {answered && (
        <p className={`mb-5 rounded-lg px-4 py-3 text-sm font-semibold ${picked === q.answer ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
          {picked === q.answer ? 'Correct! Well done.' : picked === -1 ? `Time is up. The correct answer is ${LABELS[q.answer]}) ${q.options[q.answer]}.` : `Incorrect. The correct answer is ${LABELS[q.answer]}) ${q.options[q.answer]}.`}
        </p>
      )}
      {answered && q.explanation && (
        <div className="mb-5 rounded-lg border border-line border-l-4 border-l-gold-500 bg-brand-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
          <div className="mb-1 text-xs font-bold uppercase tracking-wider text-brand-600">Why?</div>
          {q.explanation}
        </div>
      )}
      {exam && <p className="mb-5 text-sm text-muted">Final test: answers are checked at the end, so there are no hints. Pick an answer and press {last ? 'Finish' : 'Next'}.</p>}
      <div className="flex justify-end">
        <button type="button" className={btn} disabled={nextDisabled} onClick={exam ? () => commit(sel) : goNext}>{last ? 'Finish' : 'Next'}</button>
      </div>
    </div>
  )
}

const MODES = [
  { id: 'easy', title: 'Easy', desc: 'Basics and syntax. Instant feedback after every answer.', tone: 'text-green-600' },
  { id: 'medium', title: 'Medium', desc: 'Core concepts. Instant feedback after every answer.', tone: 'text-brand-600' },
  { id: 'hard', title: 'Hard', desc: 'Trickier questions. Instant feedback after every answer.', tone: 'text-red-600' },
  { id: 'all', title: 'All questions', desc: 'Every question in order. Instant feedback after every answer.', tone: 'text-slate-600' },
]

function QuizMenu({ subject, onStart }) {
  const total = subject.quiz.length
  const count = (id) => (id === 'all' ? total : subject.quiz.filter((x) => x.level === id).length)
  return (
    <div>
      <h2 className="text-xl font-bold text-ink">Choose how you want to practise</h2>
      <p className="mt-1 text-sm text-muted">Each question has 30 seconds. After every answer in practice mode you see the correct answer and why.</p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {MODES.filter((m) => count(m.id) > 0).map((m) => (
          <button key={m.id} type="button" onClick={() => onStart(m.id)}
            className="rounded-xl border border-line bg-white p-4 text-left shadow-card transition hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-pop">
            <div className="flex items-baseline justify-between"><span className={`text-lg font-extrabold ${m.tone}`}>{m.title}</span><span className="text-xs font-semibold text-muted">{count(m.id)} questions</span></div>
            <p className="mt-1.5 text-sm text-slate-600">{m.desc}</p>
          </button>
        ))}
      </div>
      <button type="button" onClick={() => onStart('final')}
        className="mt-3 flex w-full items-center gap-4 rounded-xl border-2 border-gold-500 bg-gold-100 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-pop">
        <span className="text-3xl" aria-hidden="true">🏆</span>
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-extrabold text-brand-900">Final Test</span>
          <span className="mt-0.5 block text-sm text-slate-700">All {total} questions in a random order, with no hints until the end. Score {PASS}% or more to pass.</span>
        </span>
      </button>
    </div>
  )
}

function QuizFlow({ subject }) {
  const [session, setSession] = useState(null) // { id, mode, questions } or null = menu
  const start = (mode) => {
    const all = subject.quiz
    const questions = mode === 'final' ? shuffle(all) : mode === 'all' ? all : all.filter((x) => x.level === mode)
    setSession({ id: Date.now(), mode, questions })
  }
  if (!session) return <QuizMenu subject={subject} onStart={start} />
  return <QuizRunner key={session.id} subject={subject} questions={session.questions} mode={session.mode} onRestart={() => start(session.mode)} onMenu={() => setSession(null)} />
}

export default function Quiz() {
  const s = getSubject(useParams().slug)
  usePageMeta(s ? META.subjectQuiz(subjectStats(s)) : META.quiz())
  if (!s) return <Navigate to="/" replace />
  return (
    <>
      <SubjectHeader subject={s} />
      <main className="mx-auto max-w-[760px] px-4 pb-6 sm:px-6">
        <Breadcrumbs items={[{ label: s.name, to: `/${s.slug}` }, { label: 'Quiz' }]} />
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{s.name} Quiz</h1>
          <p className="mt-2 text-muted">Practise by level or take the final test. {s.quiz.length} multiple choice questions, 30 seconds each.</p>
        </div>
        <div className="rounded-xl border border-line bg-white p-5 shadow-card sm:p-8">
          <QuizFlow key={s.slug} subject={s} />
        </div>
      </main>
    </>
  )
}
