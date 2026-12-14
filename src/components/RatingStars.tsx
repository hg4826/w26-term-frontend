import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RatingStarsProps {
  value: number
  onChange?: (value: number) => void
  size?: 'sm' | 'md'
}

// 선호도(1~5) 별점: onChange 가 있으면 클릭 가능한 입력, 없으면 표시 전용
export function RatingStars({ value, onChange, size = 'sm' }: RatingStarsProps) {
  const iconSize = size === 'sm' ? 'size-4' : 'size-6'
  return (
    <div className="flex items-center gap-0.5" aria-label={`선호도 ${value}점`}>
      {[1, 2, 3, 4, 5].map((n) => {
        const filled = n <= value
        const icon = (
          <Star className={cn(iconSize, filled ? 'fill-amber-400 text-amber-400' : 'text-slate-300')} />
        )
        return onChange ? (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className="rounded p-0.5 hover:scale-110 transition-transform"
            aria-label={`${n}점`}
          >
            {icon}
          </button>
        ) : (
          <span key={n}>{icon}</span>
        )
      })}
    </div>
  )
}
