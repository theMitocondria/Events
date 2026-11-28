// Placeholder head-and-shoulders shape. Remove once real photos are wired in.
export default function Silhouette({ color, size = 60 }: { color: string; size?: number }) {
  return (
    <svg viewBox="0 0 100 100" width={`${size}%`} height={`${size}%`} aria-hidden="true">
      <circle cx="50" cy="38" r="17" fill={color} />
      <path d="M16 96c0-20 15-32 34-32s34 12 34 32z" fill={color} />
    </svg>
  )
}
