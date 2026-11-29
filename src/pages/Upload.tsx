import { Link, Navigate, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import TopBar from '../components/TopBar'
import { CURRENT_USER } from '../data/mock'
import { useAppState } from '../state/AppState'

const CARD = 'rounded-2xl border border-line bg-white'
const MUTED = 'text-[17px] leading-normal text-muted'

export default function Upload() {
  const { events, requests, resolveRequest } = useAppState()
  const navigate = useNavigate()
  if (!CURRENT_USER.isUploader) return <Navigate to="/events" replace />

  const mine = events.filter((e) => e.mine)

  return (
    <>
      <TopBar />
      <main className="mx-auto flex max-w-[760px] flex-col gap-6 px-6 pb-16 pt-6 md:px-12">
        <h1 className="m-0 text-4xl font-extrabold leading-[1.1] text-ink">Upload</h1>

        <section className="flex flex-col gap-3.5">
          <div className="flex items-center gap-3">
            <h2 className="m-0 text-[26px] font-extrabold text-ink">Requests</h2>
            {requests.length > 0 && (
              <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-ink px-2.5 text-[17px] font-extrabold text-cream">
                {requests.length}
              </span>
            )}
          </div>
          {requests.length === 0 && <p className={`m-0 ${MUTED}`}>No requests right now.</p>}
          {requests.map((r) => {
            const eventName = events.find((e) => e.id === r.eventId)?.name
            return (
              <div key={r.id} className={`${CARD} flex flex-col gap-4 p-[18px] md:flex-row md:items-center md:justify-between md:px-[22px]`}>
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-xl font-extrabold text-ink">{r.name}</span>
                  <span className={MUTED}>{r.email}</span>
                  <span className={MUTED}>
                    Wants to see <b className="font-extrabold text-ink">{eventName}</b>
                  </span>
                </div>
                <div className="flex gap-2.5 md:flex-none">
                  <Button className="flex-1 md:flex-none" onClick={() => resolveRequest(r.id)}>Approve</Button>
                  <Button variant="secondary" className="flex-1 md:flex-none" onClick={() => resolveRequest(r.id)}>Decline</Button>
                </div>
              </div>
            )
          })}
        </section>

        <section className="mt-3 flex flex-col gap-4">
          <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
            <h2 className="m-0 text-[26px] font-extrabold text-ink">Your events</h2>
            <Button size="lg" className="w-full md:w-auto" onClick={() => navigate('/upload/new')}>
              Make an event
            </Button>
          </div>
          {mine.map((e) => (
            <div key={e.id} className={`${CARD} flex flex-col gap-3.5 p-4 md:flex-row md:items-center md:gap-[18px] md:pr-[22px]`}>
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <img
                  src={e.cover}
                  alt=""
                  className="h-[72px] w-24 flex-none rounded-[10px] object-cover"
                  style={{ filter: `hue-rotate(${e.hue}deg)` }}
                />
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="text-xl font-extrabold text-ink">{e.name}</span>
                  <span className={MUTED}>{e.date}</span>
                </div>
              </div>
              <Link
                to={`/upload/${e.id}`}
                className="inline-flex min-h-[52px] items-center justify-center rounded-full border-[1.5px] border-edge bg-white px-6 text-lg font-extrabold text-ink no-underline"
              >
                Add files
              </Link>
            </div>
          ))}
        </section>
      </main>
    </>
  )
}
