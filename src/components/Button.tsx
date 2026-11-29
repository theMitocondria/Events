import type { ButtonHTMLAttributes } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
  size?: 'nav' | 'sm' | 'md' | 'lg'
}

const SIZES = {
  nav: 'min-h-11 px-[18px] text-[17px]',
  sm: 'min-h-10 px-4 text-base',
  md: 'min-h-[52px] px-6 text-lg',
  lg: 'min-h-[60px] px-8 text-[19px]',
}

export default function Button({ variant = 'primary', size = 'md', className = '', ...rest }: Props) {
  const look = variant === 'primary' ? 'border-0 bg-ink text-cream' : 'border-[1.5px] border-edge bg-white text-ink'
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-extrabold disabled:cursor-not-allowed disabled:opacity-50 ${look} ${SIZES[size]} ${className}`}
    />
  )
}
