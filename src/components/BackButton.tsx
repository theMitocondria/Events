import { Link } from 'react-router-dom'
import { ChevronLeft } from './icons'

type Props = { to: string; label: string; onPhoto?: boolean }

// onPhoto: cream pill used on top of the event photo. Otherwise a white outlined button.
export default function BackButton({ to, label, onPhoto = false }: Props) {
  const look = onPhoto
    ? 'min-h-11 bg-cream/90 pl-3.5 pr-5'
    : 'min-h-12 border-[1.5px] border-soft-edge bg-white pl-3.5 pr-5'
  return (
    <Link to={to} className={`inline-flex items-center gap-2 rounded-full text-lg font-extrabold text-ink no-underline ${look}`}>
      <ChevronLeft />
      <span>{label}</span>
    </Link>
  )
}
