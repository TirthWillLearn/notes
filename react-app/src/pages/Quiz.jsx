import { useCallback, useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import SubjectHeader from '../components/SubjectHeader.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import { getSubject } from '../subjects.js'

const SECONDS = 30
const LABELS = ['A', 'B', 'C', 'D']
const btn = 'rounded-lg bg-brand-600 px-7 py-[13px] font-sans text-[15px] font-bold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-[#c7cad1]'

function QuizRunner({ subject }) {
  const questions = subject.quiz
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null) // chosen option index, -1 = timed out, null = unanswered
  const [answers, setAnswers] = useState([])
  const [timeLeft, setTimeLeft] = useState(SECONDS)
  const [screen, setScreen] = useState('quiz') // quiz | result | review

  const q = questions[idx]
  const answered = picked !== null
  const last = idx === questions.length - 1

  const goNext = useCallback(() => {
    if (idx + 1 < questions.length) { setIdx(idx + 1); setPicked(null); setTimeLeft(SECONDS) }
    else setScreen('result')
  }, [idx, questions.length])

  // countdown (stops once answered)
  useEffect(() => {
    if (screen !== 'quiz' || answered) return
    const t = setInterval(() => setTimeLeft((v) => v - 1), 1000)
    return () => clearInterval(t)
  }, [screen, answered, idx])

  // time ran out -> record it and reveal the correct answer with its explanation; the student presses Next when ready
  useEffect(() => {
    if (screen === 'quiz' && !answered && timeLeft <= 0) {
      setPicked(-1)
      setAnswers((a) => [...a, -1])
    }
  }, [timeLeft, screen, answered])

  const choose = (i) => {
    if (answered) return
    setPicked(i)
    setAnswers((a) => [...a, i])
    if (i === q.answer) setScore((s) => s + 1)
  }

  const restart = () => {
    setIdx(0); setScore(0); setPicked(null); setAnswers([]); setTimeLeft(SECONDS); setScreen('quiz')
  }

  const optCls = (i) => {
    let c = 'flex items-center gap-3 rounded-lg border-2 px-3.5 py-3 sm:px-4 sm:py-3.5 text-sm sm:text-[15px] transition '
    if (!answered) return c + 'cursor-pointer border-line bg-slate-50 hover:border-brand-400 hover:bg-brand-50'
    c += 'pointer-events-none cursor-not-allowed '
    if (i === q.answer) return c + 'border-green-500 bg-green-100'
    if (i === picked) return c + 'border-red-500 bg-red-50'
    return c + 'border-line bg-slate-50'
  }

  if (screen === 'result') {
    return (
      <div className="text-center">
        <div className="mb-2.5 text-5xl">🎉</div>
        <h2 className="mb-3 text-2xl font-bold text-ink">Quiz Completed!</h2>
        <div className="mb-1.5 text-lg text-slate-700">You got {score} out of {questions.length} correct!</div>
        <div className="my-[15px] mb-[25px] text-[34px] sm:text-[42px] font-bold text-brand-600">{Math.round((score / questions.length) * 100)}%</div>
        <button type="button" className={btn} onClick={restart}>Try Again</button>
        <button type="button" className={`${btn} ml-2.5 !bg-gray-500 hover:!bg-gray-600`} onClick={() => setScreen('review')}>Review Answers</button>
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

  return (
    <div>
      <div className="mb-5">
        <div className="mb-2 flex justify-between text-sm font-bold text-muted">
          <span>Question {idx + 1} of {questions.length}</span>
          <span className={`inline-flex items-center gap-1 ${timeLeft <= 10 ? 'text-red-600' : 'text-brand-600'}`}>⏱ {Math.max(timeLeft, 0)}s</span>
          <span>Score: {score}</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-[5px] bg-brand-100">
          <div className="h-full rounded-[5px] bg-brand-600 transition-[width] duration-300" style={{ width: `${(idx / questions.length) * 100}%` }} />
        </div>
      </div>
      <div className="my-5 text-[17px] sm:text-[19px] font-bold leading-normal text-ink">{q.question}</div>
      <div className="mb-7 flex flex-col gap-3">
        {q.options.map((o, i) => (
          <label key={i} className={optCls(i)}>
            <input type="radio" name="option" checked={picked === i} onChange={() => choose(i)} disabled={answered} className="size-[17px] shrink-0 accent-brand-600" />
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
      <div className="flex justify-end">
        <button type="button" className={btn} disabled={!answered} onClick={goNext}>{last ? 'Finish' : 'Next'}</button>
      </div>
    </div>
  )
}

export default function Quiz() {
  const s = getSubject(useParams().slug)
  if (!s) return <Navigate to="/" replace />
  return (
    <>
      <SubjectHeader subject={s} />
      <main className="mx-auto max-w-[760px] px-4 pb-6 sm:px-6">
        <Breadcrumbs items={[{ label: s.name, to: `/${s.slug}` }, { label: 'Quiz' }]} />
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{s.name} Quiz</h1>
          <p className="mt-2 text-muted">Test your {s.name} knowledge with {s.quiz.length} multiple choice questions. You have 30 seconds per question.</p>
        </div>
        <div className="rounded-xl border border-line bg-white p-5 shadow-card sm:p-8">
          <QuizRunner key={s.slug} subject={s} />
        </div>
      </main>
    </>
  )
}
