import { Link } from 'react-router-dom'
import type { EventItem } from '../data/mock'
import { Check, Lock } from './icons'

type Props = { event: EventItem; state: 'open' | 'locked' | 'sent'; onRequest: () => void }

const CARD = 'block w-full overflow-hidden rounded-2xl border border-line bg-white p-0 text-left no-underline font-[inherit]'

export default function EventCard({ event, state, onRequest }: Props) {
  const inner = (
    <>
      <div className="relative">
        <img
          src={event.cover}
          alt=""
          className="block aspect-[4/3] w-full object-cover"
          style={{ filter: `hue-rotate(${event.hue}deg)` }}
        />
        {state !== 'open' && (
          <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white">
            <Lock />
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1 px-5 pb-5 pt-4">
        <span className="text-[22px] font-extrabold leading-tight text-ink">{event.name}</span>
        <span className="text-[17px] text-muted">{event.date}</span>
        {state === 'locked' && <span className="text-[17px] font-extrabold text-ink">Request access</span>}
        {state === 'sent' && (
          <span className="inline-flex items-center gap-1.5 text-[17px] text-muted">
            <Check className="h-[18px] w-[18px]" />
            Request sent
          </span>
        )}
      </div>
    </>
  )

  if (state === 'open') {
    return <Link to={`/events/${event.id}`} className={CARD}>{inner}</Link>
  }
  if (state === 'locked') {
    return (
      <button type="button" aria-haspopup="dialog" onClick={onRequest} className={`${CARD} cursor-pointer`}>
        {inner}
      </button>
    )
  }
  return <div className={CARD}>{inner}</div>
}
