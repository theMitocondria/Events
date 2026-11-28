import { Link } from 'react-router-dom'
import { MOCK_EMAIL } from '../data/mock'

export default function TopBar() {
  return (
    <header className="flex min-h-[72px] items-center justify-between border-b border-line bg-cream px-6 md:px-12">
      <Link to="/events" className="text-[28px] font-extrabold tracking-tight text-ink no-underline">
        Events
      </Link>
      <div className="flex items-center gap-5">
        <span className="hidden text-[17px] text-muted md:inline">{MOCK_EMAIL}</span>
        <Link to="/" className="flex min-h-11 items-center text-[17px] font-extrabold text-ink underline">
          Sign out
        </Link>
      </div>
    </header>
  )
}
