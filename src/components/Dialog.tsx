import { useEffect } from 'react'
import type { ReactNode } from 'react'

// White box over a dimmed page. Click outside or press Escape to close.
export default function Dialog({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-6" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-[460px] flex-col gap-3 rounded-[20px] bg-white p-7"
      >
        <h2 className="m-0 text-[26px] font-extrabold text-ink">{title}</h2>
        {children}
      </div>
    </div>
  )
}
