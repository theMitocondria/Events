import { Link } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { events } from '../data/mock'

export default function EventsList() {
  return (
    <>
      <TopBar />
      <main className="mx-auto grid max-w-[1100px] grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-7 px-6 pb-12 pt-8 md:px-12">
        {events.map((e) => (
          <Link
            key={e.id}
            to={`/events/${e.id}`}
            className="block overflow-hidden rounded-2xl border border-line bg-white no-underline"
          >
            <div className="aspect-[4/3] w-full" style={{ background: e.tint }} />
            <div className="flex flex-col gap-1 px-5 pb-5 pt-4">
              <span className="text-[22px] font-extrabold leading-tight text-ink">{e.name}</span>
              <span className="text-[17px] text-muted">{e.date}</span>
            </div>
          </Link>
        ))}
      </main>
    </>
  )
}
