import { useState } from 'react'
import type { EventItem } from '../data/mock'
import { useAppState } from '../state/AppState'
import Button from './Button'
import Dialog from './Dialog'

const TEXT = 'm-0 mb-3 text-[19px] leading-normal text-muted'

export default function RequestAccessDialog({ event, onClose }: { event: EventItem; onClose: () => void }) {
  const { requestAccess } = useAppState()
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <Dialog title="Request sent" onClose={onClose}>
        <p className={TEXT}>
          You’ll be able to open <b className="font-extrabold text-ink">{event.name}</b> once it’s approved. Check back later.
        </p>
        <Button size="lg" onClick={onClose}>OK</Button>
      </Dialog>
    )
  }
  return (
    <Dialog title="Request access?" onClose={onClose}>
      <p className={TEXT}>
        Ask to see the photos from <b className="font-extrabold text-ink">{event.name}</b>. The person who uploaded it will get your request.
      </p>
      <Button
        size="lg"
        onClick={() => {
          requestAccess(event.id)
          setSent(true)
        }}
      >
        Request access
      </Button>
      <Button size="lg" variant="secondary" onClick={onClose}>Cancel</Button>
    </Dialog>
  )
}
