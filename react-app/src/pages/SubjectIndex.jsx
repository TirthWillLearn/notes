import { Link, Navigate, useParams } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import { getSubject } from '../subjects.js'

export default function SubjectIndex() {
  const s = getSubject(useParams().slug)
  if (!s) return <Navigate to="/" replace />
  const links = [
    { to: 'theory', label: `${s.name} Theory` },
    { to: 'programs', label: `${s.name} Programs` },
    { to: 'quiz', label: `${s.name} Quiz` },
  ]
  return (
    <>
      <main className="mx-auto mt-[30px] sm:mt-[45px] max-w-[850px] px-5">
        <div className="mb-[30px] text-center">
          <h2 className="text-[21px] sm:text-[25px] font-bold text-gray-800">{s.name}</h2>
          <p className="mt-2 text-gray-500">Choose what you want to study</p>
        </div>
        <div className="flex flex-col gap-[15px]">
          {links.map((l) => (
            <Link key={l.to} to={`/${s.slug}/${l.to}`} className="flex items-center justify-between rounded-xl bg-white px-5 py-[19px] sm:px-[25px] sm:py-[22px] text-[17px] sm:text-[19px] font-bold text-gray-800 shadow-md transition hover:-translate-y-[3px] hover:bg-[#f8fbff] hover:shadow-lg">
              <span>{l.label}</span><span className="text-[22px] text-blue-600">&rarr;</span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
