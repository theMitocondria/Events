import { Link } from 'react-router-dom'
import { people } from '../data/mock'
import { useInfiniteCount } from '../hooks/useInfiniteCount'
import Silhouette from './Silhouette'

// Face circles. 12 first, more load automatically while scrolling.
export default function PeopleGrid({ eventId }: { eventId: string }) {
  const { count, sentinelRef } = useInfiniteCount(people.length, 12, 12)
  return (
    <>
      <div className="mt-1 grid grid-cols-3 gap-4 md:grid-cols-6 md:gap-7">
        {people.slice(0, count).map((p) => (
          <Link
            key={p.id}
            to={`/events/${eventId}/people/${p.id}`}
            aria-label="Show photos of this person"
            className="flex aspect-square w-full items-end justify-center overflow-hidden rounded-full"
            style={{ background: p.tint }}
          >
            <Silhouette color={p.dark} />
          </Link>
        ))}
      </div>
      {count < people.length && <div ref={sentinelRef} className="h-px" />}
    </>
  )
}
