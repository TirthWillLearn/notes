export default function PageHeader({ subtitle }) {
  return (
    <header className="bg-white px-4 py-[22px] text-center shadow-md">
      <h1 className="text-[21px] sm:text-[27px] tracking-wide text-gray-800 font-bold">Cursor Computers Academy</h1>
      {subtitle && <p className="mt-[7px] text-sm text-gray-500">{subtitle}</p>}
    </header>
  )
}
