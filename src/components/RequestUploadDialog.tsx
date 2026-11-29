import { useState } from 'react'
import { useAppState } from '../state/AppState'
import Button from './Button'
import Dialog from './Dialog'

const TEXT = 'm-0 mb-3 text-[19px] leading-normal text-muted'

export default function RequestUploadDialog({ onClose }: { onClose: () => void }) {
  const { uploadRequested, requestUpload } = useAppState()
  const [sent, setSent] = useState(uploadRequested)

  if (sent) {
    return (
      <Dialog title="Request sent" onClose={onClose}>
        <p className={TEXT}>You’ll be able to upload once it’s approved. Check back later.</p>
        <Button size="lg" onClick={onClose}>OK</Button>
      </Dialog>
    )
  }
  return (
    <Dialog title="Want to upload?" onClose={onClose}>
      <p className={TEXT}>
        Uploading isn’t open for your account yet. Send a request and you’ll be able to upload once it’s approved.
      </p>
      <Button
        size="lg"
        onClick={() => {
          requestUpload()
          setSent(true)
        }}
      >
        Request upload
      </Button>
      <Button size="lg" variant="secondary" onClick={onClose}>Cancel</Button>
    </Dialog>
  )
}
