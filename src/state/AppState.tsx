import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import { events as seedEvents, uploadRequests as seedRequests } from '../data/mock'
import type { EventItem, UploadRequest } from '../data/mock'

// In-memory stand-in for the backend. Everything resets on page refresh.
type AppState = {
  events: EventItem[]
  addEvent: (e: EventItem) => void
  requestedIds: string[] // events this user asked access for
  requestAccess: (id: string) => void
  uploadRequested: boolean // this user asked to become an uploader
  requestUpload: () => void
  requests: UploadRequest[] // access requests waiting for the uploader
  resolveRequest: (id: string) => void
}

const Ctx = createContext<AppState | null>(null)

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<EventItem[]>(seedEvents)
  const [requestedIds, setRequestedIds] = useState<string[]>(['sharma-reception'])
  const [uploadRequested, setUploadRequested] = useState(false)
  const [requests, setRequests] = useState<UploadRequest[]>(seedRequests)

  const value: AppState = {
    events,
    addEvent: (e) => setEvents((es) => [e, ...es]),
    requestedIds,
    requestAccess: (id) => setRequestedIds((ids) => (ids.includes(id) ? ids : [...ids, id])),
    uploadRequested,
    requestUpload: () => setUploadRequested(true),
    requests,
    resolveRequest: (id) => setRequests((rs) => rs.filter((r) => r.id !== id)),
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useAppState() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useAppState must be used inside AppStateProvider')
  return v
}
