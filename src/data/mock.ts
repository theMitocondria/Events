// Dummy data. When the backend is ready, replace these with API calls.

export type EventItem = { id: string; name: string; date: string; tint: string }
export type Person = { id: string; tint: string; dark: string }
export type Media = { id: number; tint: string; dark: string; kind: 'photo' | 'video'; duration?: string }

export const MOCK_EMAIL = 'dhruv@gmail.com'

// Stand-in image used for the event cover and the full-screen photo view.
export const COVER_IMAGE = '/sample/event-cover.jpg'

const TINTS = ['#E8DFCF', '#DDE6DA', '#E6DADA', '#D9E2EA', '#EADFC8', '#DCD9E8']
const DARKS = ['#CDBFA6', '#B9CDB4', '#CDB5B5', '#B2C4D3', '#D2C3A0', '#BDB8D6']

export const events: EventItem[] = [
  { id: 'sharma-wedding', name: 'Sharma Wedding', date: '12 February 2026', tint: TINTS[0] },
  { id: 'goa-trip', name: 'Goa Trip', date: '3 December 2025', tint: TINTS[1] },
  { id: 'riyas-birthday', name: "Riya's Birthday", date: '18 August 2025', tint: TINTS[2] },
  { id: 'sharma-reception', name: 'Sharma Reception', date: '14 February 2026', tint: TINTS[3] },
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

export function getEvent(id: string | undefined): EventItem {
  return events.find((e) => e.id === id) ?? events[0]
}
