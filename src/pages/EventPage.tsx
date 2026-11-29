import { useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import TopBar from '../components/TopBar'
import BackButton from '../components/BackButton'
import Tabs from '../components/Tabs'
import type { TabValue } from '../components/Tabs'
import PeopleGrid from '../components/PeopleGrid'
import MediaSection from '../components/MediaSection'
import { EVERYONE_MEDIA, getEvent } from '../data/mock'
import { useAppState } from '../state/AppState'

const CONTAINER = 'mx-auto max-w-[1100px] px-6 md:px-12'

export default function EventPage() {
  const { eventId } = useParams()
  const { events } = useAppState()
  const event = getEvent(events, eventId)
  const [tab, setTab] = useState<TabValue>('find')

  // Locked events can't be opened by URL either
  if (event.access !== 'open') return <Navigate to="/events" replace />

  return (
    <>
      <TopBar />

      {/* Full-width photo that fades into the page background */}
      <section className="relative h-[360px] w-full bg-[#b9a98c] md:h-[520px]">
        <img
          src={event.cover}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: `hue-rotate(${event.hue}deg)` }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(250,246,238,0) 0%, rgba(250,246,238,0.85) 50%, #faf6ee 72%, #faf6ee 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-4">
          <div className={CONTAINER}>
            <BackButton to="/events" label="Back to events" onPhoto />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0">
          <div className={`${CONTAINER} flex flex-col gap-1 pb-3`}>
            <h1 className="m-0 text-[34px] font-extrabold leading-[1.1] text-ink md:text-[56px]">{event.name}</h1>
            <span className="text-lg text-muted md:text-[22px]">{event.date}</span>
          </div>
        </div>
      </section>

      <main className={`${CONTAINER} flex flex-col gap-5 pb-14 pt-4`}>
        <Tabs value={tab} onChange={setTab} />
        {tab === 'find' ? (
          <>
            <p className="m-0 text-[17px] leading-normal text-muted">
              Tap your face to see your photos. Can't find yourself? Keep scrolling.
            </p>
            <PeopleGrid eventId={event.id} />
          </>
        ) : (
          <MediaSection items={EVERYONE_MEDIA} />
        )}
      </main>
    </>
  )
}
