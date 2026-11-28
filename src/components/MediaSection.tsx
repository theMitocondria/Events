import { useState } from 'react'
import type { Media } from '../data/mock'
import Silhouette from './Silhouette'
import PhotoViewer from './PhotoViewer'
import { Play } from './icons'

const STEP = 12

// Grid of photos/videos + "Show more photos" button + full-screen viewer.
export default function MediaSection({ items }: { items: Media[] }) {
  const [shown, setShown] = useState(STEP)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
        {items.slice(0, shown).map((m, i) => (
          <button
            key={m.id}
            type="button"
            aria-label={m.kind === 'video' ? 'Open video' : 'Open photo'}
            onClick={() => setOpenIndex(i)}
            className="relative flex aspect-[4/3] w-full cursor-pointer items-end justify-center overflow-hidden rounded-xl border-0 p-0"
            style={{ background: m.tint }}
          >
            <Silhouette color={m.dark} size={46} />
            {m.kind === 'video' && (
              <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-black/70 px-2.5 py-1 text-sm font-extrabold text-white">
                <Play />
                {m.duration}
              </span>
            )}
          </button>
        ))}
      </div>

      {shown < items.length && (
        <div className="mt-3 flex justify-center">
          <button
            type="button"
            onClick={() => setShown((s) => Math.min(s + STEP, items.length))}
            className="min-h-14 cursor-pointer rounded-full border-[1.5px] border-edge bg-white px-9 text-[19px] font-extrabold text-ink"
          >
            Show more photos
          </button>
        </div>
      )}

      {openIndex !== null && (
        <PhotoViewer items={items} index={openIndex} onChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </>
  )
}
