import { Link } from 'react-router-dom'
import Footer from '../components/Footer.jsx'
import { subjects } from '../subjects.js'

export default function Home() {
  return (
    <>
      <main className="mx-auto mt-[30px] sm:mt-[50px] max-w-[800px] px-5">
        {subjects.map((s) => (
          <div key={s.slug} className="mb-[15px] rounded-xl bg-white px-[25px] py-[22px] shadow-md">
            <Link to={`/${s.slug}`} className="block rounded-lg px-[18px] py-[15px] text-lg sm:text-xl font-bold text-blue-600 transition hover:translate-x-[5px] hover:bg-[#eef4ff] hover:text-[#174ea6]">
              {s.card}
            </Link>
          </div>
        ))}
      </main>
      <Footer />
    </>
  )
}
