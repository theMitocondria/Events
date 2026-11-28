export type TabValue = 'find' | 'everyone'

const TABS: { value: TabValue; label: string }[] = [
  { value: 'find', label: 'Find Yourself' },
  { value: 'everyone', label: 'Everyone' },
]

export default function Tabs({ value, onChange }: { value: TabValue; onChange: (v: TabValue) => void }) {
  return (
    <div className="flex gap-3">
      {TABS.map((t) => {
        const selected = t.value === value
        return (
          <button
            key={t.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(t.value)}
            className={`min-h-[52px] flex-1 cursor-pointer rounded-full border-[1.5px] px-6 text-[19px] font-extrabold md:min-w-[220px] md:flex-none ${
              selected ? 'border-ink bg-ink text-cream' : 'border-edge bg-white text-ink'
            }`}
          >
            {t.label}
          </button>
        )
      })}
    </div>
  )
}
