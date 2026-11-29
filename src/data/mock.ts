// Dummy data. When the backend is ready, replace these with API calls.

export type EventItem = {
  id: string
  name: string
  date: string
  tint: string
  hue: number // only used to tint the stand-in cover image; remove with real covers
  cover: string // thumbnail: event card AND the faded photo at the top of the event page
  access: 'open' | 'locked' // 'locked' = the user must request access
  mine?: boolean // uploaded by the current user
}
export type Person = { id: string; tint: string; dark: string }
export type Media = { id: number; tint: string; dark: string; kind: 'photo' | 'video'; duration?: string }
export type UploadRequest = { id: string; name: string; email: string; eventId: string }

// Flip isUploader to false to see what everyone else gets (the "Want to upload?" popup).
export const CURRENT_USER = { isUploader: true }

// Stand-in image used for covers and the full-screen photo view.
export const COVER_IMAGE = '/sample/event-cover.jpg'

const TINTS = ['#E8DFCF', '#DDE6DA', '#E6DADA', '#D9E2EA', '#EADFC8', '#DCD9E8']
const DARKS = ['#CDBFA6', '#B9CDB4', '#CDB5B5', '#B2C4D3', '#D2C3A0', '#BDB8D6']

export const events: EventItem[] = [
  { id: 'sharma-wedding', name: 'Sharma Wedding', date: '12 February 2026', tint: TINTS[0], hue: 0, cover: COVER_IMAGE, access: 'open', mine: true },
  { id: 'goa-trip', name: 'Goa Trip', date: '3 December 2025', tint: TINTS[1], hue: 60, cover: COVER_IMAGE, access: 'open', mine: true },
  { id: 'riyas-birthday', name: 'Riya’s Birthday', date: '18 August 2025', tint: TINTS[2], hue: 150, cover: COVER_IMAGE, access: 'locked' },
  { id: 'sharma-reception', name: 'Sharma Reception', date: '14 February 2026', tint: TINTS[3], hue: 220, cover: COVER_IMAGE, access: 'locked' },
]

export const uploadRequests: UploadRequest[] = [
  { id: 'r1', name: 'Anita Sharma', email: 'anita.sharma@gmail.com', eventId: 'sharma-wedding' },
  { id: 'r2', name: 'Rohan Mehta', email: 'rohan.m@gmail.com', eventId: 'sharma-wedding' },
  { id: 'r3', name: 'Priya Verma', email: 'priya.v@gmail.com', eventId: 'goa-trip' },
]

export const people: Person[] = Array.from({ length: 40 }, (_, i) => ({
  id: `p${i + 1}`,
  tint: TINTS[i % TINTS.length],
  dark: DARKS[i % DARKS.length],
}))

const DURATIONS = ['0:42', '1:15', '0:18', '2:03']

export function makeMedia(total: number): Media[] {
  return Array.from({ length: total }, (_, i) => {
    const isVideo = i % 7 === 2
    return {
      id: i + 1,
      tint: TINTS[i % TINTS.length],
      dark: DARKS[i % DARKS.length],
      kind: isVideo ? 'video' : 'photo',
      duration: isVideo ? DURATIONS[i % DURATIONS.length] : undefined,
    }
  })
}

export const EVERYONE_MEDIA = makeMedia(240)
export const PERSON_MEDIA = makeMedia(36)

export function getEvent(list: EventItem[], id: string | undefined): EventItem {
  return list.find((e) => e.id === id) ?? list[0]
}
