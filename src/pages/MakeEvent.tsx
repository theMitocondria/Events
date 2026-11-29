import { useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'
import Button from '../components/Button'
import TopBar from '../components/TopBar'
import { COVER_IMAGE, CURRENT_USER } from '../data/mock'
import { useAppState } from '../state/AppState'

const INPUT =
  'box-border min-h-14 w-full rounded-[14px] border-[1.5px] border-edge bg-white px-[18px] font-[inherit] text-[19px] text-ink placeholder:text-[#6f6a60]'
const LABEL = 'text-[19px] font-extrabold text-ink'

function formatDate(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function MakeEvent() {
  const { addEvent } = useAppState()
  const navigate = useNavigate()
  const fileRef = useRef<HTMLInputElement>(null)
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [preview, setPreview] = useState<string | null>(null)

  if (!CURRENT_USER.isUploader) return <Navigate to="/events" replace />

  const ready = name.trim() !== '' && date !== ''

  const submit = () => {
    const id = `${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString(36)}`
    addEvent({
      id,
      name: name.trim(),
      date: formatDate(date),
      tint: '#E8DFCF',
      hue: 0,
      cover: preview ?? COVER_IMAGE,
      access: 'open',
      mine: true,
    })
    navigate(`/upload/${id}`)
  }

  return (
    <>
      <TopBar />
      <main className="mx-auto flex max-w-[640px] flex-col gap-6 px-6 pb-16 pt-6 md:px-12">
        <div className="self-start">
          <BackButton to="/upload" label="Back" />
        </div>
        <h1 className="m-0 text-4xl font-extrabold leading-[1.1] text-ink">Make an event</h1>

        <label className="flex flex-col gap-2">
          <span className={LABEL}>Event name</span>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="For example, Sharma Wedding" className={INPUT} />
        </label>

        <label className="flex flex-col gap-2">
          <span className={LABEL}>Date</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={INPUT} />
        </label>

        <div className="flex flex-col gap-2">
          <span className={LABEL}>Thumbnail</span>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) setPreview(URL.createObjectURL(file))
            }}
          />
          {preview ? (
            <div className="flex flex-col items-start gap-3">
              <img src={preview} alt="" className="aspect-[4/3] max-h-[360px] w-full rounded-2xl object-cover" />
              <Button variant="secondary" onClick={() => fileRef.current?.click()}>Change photo</Button>
            </div>
          ) : (
            <div className="flex aspect-[4/3] max-h-[360px] w-full flex-col items-center justify-center gap-3.5 rounded-2xl border-2 border-dashed border-soft-edge bg-white p-4 text-center">
              <Button variant="secondary" onClick={() => fileRef.current?.click()}>Add a photo</Button>
              <span className="max-w-[340px] text-[17px] leading-normal text-muted">
                This photo shows on the event card and at the top of the event page.
              </span>
            </div>
          )}
        </div>

        <Button size="lg" disabled={!ready} onClick={submit} className="w-full md:min-w-60 md:w-auto md:self-start">
          Make event
        </Button>
      </main>
    </>
  )
}
