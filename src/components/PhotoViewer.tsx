import { useEffect, useRef } from 'react'
import { COVER_IMAGE } from '../data/mock'
import type { Media } from '../data/mock'
import { ChevronLeft, ChevronRight, Close, Download, Play, Share } from './icons'

type Props = { items: Media[]; index: number; onChange: (i: number) => void; onClose: () => void }

export default function PhotoViewer({ items, index, onChange, onClose }: Props) {
  const total = items.length
  const item = items[index]
  const touchX = useRef<number | null>(null)

  const prev = () => onChange(Math.max(index - 1, 0))
  const next = () => onChange(Math.min(index + 1, total - 1))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  })

  // Phone: share the actual file. If the browser can't, fall back to a normal download.
  const share = async () => {
    try {
      const blob = await (await fetch(COVER_IMAGE)).blob()
      const file = new File([blob], 'event-photo.jpg', { type: blob.type })
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] })
        return
      }
    } catch {
      /* user cancelled, or sharing not supported */
    }
    document.getElementById('download-link')?.click()
  }

  const arrowClass =
    'hidden h-14 w-14 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 text-white md:flex'

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-viewer text-white">
      <div className="flex min-h-[72px] items-center justify-between pl-5 pr-4 md:min-h-20 md:px-8">
        <span className="text-[19px] font-extrabold md:text-xl">
          {index + 1} of {total}
        </span>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-0 bg-white/15 text-white"
        >
          <Close />
        </button>
      </div>

      <div
        className="flex flex-1 items-center justify-center gap-8 md:px-8"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (dx > 50) prev()
          if (dx < -50) next()
          touchX.current = null
        }}
      >
        <button type="button" aria-label="Previous photo" onClick={prev} className={`${arrowClass} ${index === 0 ? 'invisible' : ''}`}>
          <ChevronLeft className="h-6 w-6" />
        </button>
        <div className="relative w-full md:max-w-[980px]">
          <img src={COVER_IMAGE} alt="" className="h-[300px] w-full object-cover md:h-[560px] md:rounded-lg" />
          {item.kind === 'video' && (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-black/60 text-white">
                <Play className="h-8 w-8" />
              </span>
            </span>
          )}
        </div>
        <button type="button" aria-label="Next photo" onClick={next} className={`${arrowClass} ${index === total - 1 ? 'invisible' : ''}`}>
          <ChevronRight />
        </button>
      </div>

      <div className="flex gap-3 px-5 pb-8 pt-5 md:min-h-[120px] md:items-center md:justify-center md:p-0">
        <a
          id="download-link"
          href={COVER_IMAGE}
          download="event-photo.jpg"
          className="inline-flex min-h-[60px] flex-1 items-center justify-center gap-2.5 rounded-full bg-white px-11 text-[19px] font-extrabold text-viewer no-underline md:flex-none md:text-xl"
        >
          <Download className="h-[22px] w-[22px]" />
          Download
        </a>
        <button
          type="button"
          onClick={share}
          className="inline-flex min-h-[60px] flex-1 cursor-pointer items-center justify-center gap-2.5 rounded-full border-2 border-white bg-transparent text-[19px] font-extrabold text-white md:hidden"
        >
          <Share className="h-[22px] w-[22px]" />
          Share
        </button>
      </div>
    </div>
  )
}
