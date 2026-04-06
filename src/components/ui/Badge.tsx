import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'promo' | 'diskon' | 'baru' | 'terlaris' | 'info'
  className?: string
}

const variantClasses = {
  promo: 'bg-yellow-100 text-yellow-800',
  diskon: 'bg-red-100 text-red-800',
  baru: 'bg-emerald-100 text-emerald-800',
  terlaris: 'bg-violet-100 text-violet-800',
  info: 'bg-indigo-100 text-indigo-800',
}

export default function Badge({ children, variant = 'info', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block text-[9px] font-extrabold px-2 py-0.5 rounded-full',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
