import { useParams } from 'react-router-dom'
import TopBar from '../components/TopBar'
import BackButton from '../components/BackButton'
import MediaSection from '../components/MediaSection'
import Silhouette from '../components/Silhouette'
import { PERSON_MEDIA, getEvent, people } from '../data/mock'
import { useAppState } from '../state/AppState'

export default function PersonPage() {
  const { eventId, personId } = useParams()
  const { events } = useAppState()
  const event = getEvent(events, eventId)
  const person = people.find((p) => p.id === personId) ?? people[0]

  return (
    <>
      <TopBar />
      <main className="mx-auto flex max-w-[1100px] flex-col gap-5 px-6 pb-14 pt-5 md:px-12">
        <div className="flex flex-col items-center gap-4">
          <div className="self-start">
            <BackButton to={`/events/${event.id}`} label="Back" />
          </div>
          <div
            className="flex h-[72px] w-[72px] items-end justify-center overflow-hidden rounded-full md:h-[88px] md:w-[88px]"
            style={{ background: person.tint }}
          >
            <Silhouette color={person.dark} size={62} />
          </div>
        </div>
        <MediaSection items={PERSON_MEDIA} />
      </main>
    </>
  )
}
