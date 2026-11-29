import { useEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import Button from '../components/Button'
import { Check, UploadIcon } from '../components/icons'
import TopBar from '../components/TopBar'
import { CURRENT_USER, getEvent } from '../data/mock'
import { useAppState } from '../state/AppState'

type UploadFile = {
  id: number
  name: string
  thumb?: string
  progress: number
  status: 'uploading' | 'done' | 'failed'
  tried: boolean
}

const CARD = 'rounded-2xl border border-line bg-white p-5'
const MUTED = 'text-[17px] leading-normal text-muted'

export default function EventUpload() {
  const { eventId } = useParams()
  const { events } = useAppState()
  const event = getEvent(events, eventId)

  const inputRef = useRef<HTMLInputElement>(null)
  const nextId = useRef(0)
  const [files, setFiles] = useState<UploadFile[]>([])
  const [faces, setFaces] = useState<'off' | 'running' | 'done'>('off')
  const [facePct, setFacePct] = useState(0)

  const active = files.some((f) => f.status === 'uploading')

  // DUMMY upload: 3 files at a time, +25% every 0.4s. Every 5th file fails once so "Retry" can be seen.
  // Replace this effect with real upload calls to the backend.
  useEffect(() => {
    if (!active) return
    const timer = setInterval(() => {
      setFiles((prev) => {
        let slots = 3
        return prev.map((f) => {
          if (f.status !== 'uploading' || slots === 0) return f
          slots--
          const progress = Math.min(f.progress + 25, 100)
          if (progress < 100) return { ...f, progress }
          if (!f.tried && f.id % 5 === 4) return { ...f, progress: 0, status: 'failed', tried: true }
          return { ...f, progress: 100, status: 'done', tried: true }
        })
      })
    }, 400)
    return () => clearInterval(timer)
  }, [active])

  // DUMMY face detection: counts up to 100%.
  useEffect(() => {
    if (faces !== 'running') return
    const timer = setInterval(() => setFacePct((p) => p + 10), 500)
    return () => clearInterval(timer)
  }, [faces])
  useEffect(() => {
    if (facePct >= 100) setFaces('done')
  }, [facePct])

  if (!CURRENT_USER.isUploader) return <Navigate to="/events" replace />

  const addFiles = (list: FileList | null) => {
    if (!list) return
    const added: UploadFile[] = Array.from(list).map((f) => ({
      id: nextId.current++,
      name: f.name,
      thumb: f.type.startsWith('image/') ? URL.createObjectURL(f) : undefined,
      progress: 0,
      status: 'uploading',
      tried: false,
    }))
    setFiles((prev) => [...prev, ...added])
  }

  const retry = (id: number) =>
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, status: 'uploading', progress: 0 } : f)))

  const total = files.length
  const done = files.filter((f) => f.status === 'done').length
  const failed = files.filter((f) => f.status === 'failed').length
  const summary = active
    ? `Uploading ${done} of ${total}`
    : failed > 0
      ? `${done} of ${total} uploaded. ${failed} failed.`
      : `All ${total} uploaded`

  return (
    <>
      <TopBar />
      <main className="mx-auto flex max-w-[760px] flex-col gap-6 px-6 pb-16 pt-6 md:px-12">
        <div className="self-start">
          <BackButton to="/upload" label="Back" />
        </div>

        <div className="flex items-center gap-4">
          <img
            src={event.cover}
            alt=""
            className="h-[72px] w-24 flex-none rounded-[10px] object-cover"
            style={{ filter: `hue-rotate(${event.hue}deg)` }}
          />
          <div className="flex flex-col gap-0.5">
            <span className="text-[26px] font-extrabold leading-[1.15] text-ink md:text-[32px]">{event.name}</span>
            <span className={MUTED}>{event.date}</span>
          </div>
        </div>

        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            addFiles(e.dataTransfer.files)
          }}
          className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-soft-edge bg-white px-4 py-7"
        >
          <input ref={inputRef} type="file" multiple accept="image/*,video/*" className="hidden" onChange={(e) => addFiles(e.target.files)} />
          <Button size="lg" className="min-w-[280px]" onClick={() => inputRef.current?.click()}>
            <UploadIcon />
            Add photos and videos
          </Button>
          <span className={`hidden md:block ${MUTED}`}>or drag them here</span>
        </div>

        {total > 0 && (
          <div className={`${CARD} flex flex-col gap-3`}>
            <span className="text-xl font-extrabold text-ink">{summary}</span>
            <div className="h-3 w-full rounded-md bg-line">
              <div className="h-3 rounded-md bg-ink transition-[width]" style={{ width: `${(done / total) * 100}%` }} />
            </div>
            {active && <span className={MUTED}>Please keep this page open until it finishes.</span>}
            <div className="mt-2">
              {files.map((f) => (
                <div key={f.id} className="flex items-center gap-3.5 border-t border-line py-3">
                  {f.thumb ? (
                    <img src={f.thumb} alt="" className="h-[42px] w-14 flex-none rounded-lg object-cover" />
                  ) : (
                    <div className="h-[42px] w-14 flex-none rounded-lg bg-line" />
                  )}
                  <span className="min-w-0 flex-1 truncate text-lg text-ink">{f.name}</span>
                  {f.status === 'done' && (
                    <span className="inline-flex items-center gap-1.5 text-[17px] font-extrabold text-ink">
                      <Check />
                      Done
                    </span>
                  )}
                  {f.status === 'uploading' && (
                    <div className="flex items-center gap-2.5">
                      <div className="h-2 w-[90px] rounded bg-line">
                        <div className="h-2 rounded bg-ink" style={{ width: `${f.progress}%` }} />
                      </div>
                      <span className="text-[17px] text-muted">{f.progress}%</span>
                    </div>
                  )}
                  {f.status === 'failed' && (
                    <div className="flex items-center gap-2.5">
                      <span className="text-[17px] text-alert">Failed</span>
                      <Button size="sm" variant="secondary" onClick={() => retry(f.id)}>Retry</Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className={`${CARD} flex flex-col gap-3.5`}>
          <span className="text-xl font-extrabold text-ink">Face detection</span>
          <span className={MUTED}>Groups the faces in your photos so guests can find themselves.</span>
          {faces === 'off' && (
            <Button
              size="lg"
              className="w-full md:w-auto md:self-start"
              onClick={() => {
                setFacePct(0)
                setFaces('running')
              }}
            >
              Enable face detection
            </Button>
          )}
          {faces === 'running' && (
            <Button size="lg" disabled className="w-full md:w-auto md:self-start">
              Finding faces… {Math.min(facePct, 100)}% done
            </Button>
          )}
          {faces === 'done' && (
            <span className="inline-flex items-center gap-2 text-lg font-extrabold text-ink">
              <Check />
              Faces found. Guests can now find themselves.
            </span>
          )}
        </div>
      </main>
    </>
  )
}
