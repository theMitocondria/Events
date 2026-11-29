import { useState } from 'react'
import EventCard from '../components/EventCard'
import RequestAccessDialog from '../components/RequestAccessDialog'
import TopBar from '../components/TopBar'
import type { EventItem } from '../data/mock'
import { useAppState } from '../state/AppState'

export default function EventsList() {
  const { events, requestedIds } = useAppState()
  const [asking, setAsking] = useState<EventItem | null>(null)

  return (
    <>
      <TopBar />
      <main className="mx-auto grid max-w-[1100px] grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-7 px-6 pb-12 pt-8 md:px-12">
        {events.map((e) => (
          <EventCard
            key={e.id}
            event={e}
            state={e.access === 'open' ? 'open' : requestedIds.includes(e.id) ? 'sent' : 'locked'}
            onRequest={() => setAsking(e)}
          />
        ))}
      </main>
      {asking && <RequestAccessDialog event={asking} onClose={() => setAsking(null)} />}
    </>
  )
}
