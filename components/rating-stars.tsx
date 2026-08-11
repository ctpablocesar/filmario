import { cn } from '@/lib/utils'
import { Star } from 'lucide-react'

export function RatingStars({
  score,
  showValue = true,
  className
}: {
  score: number
  showValue?: boolean
  className?: string
}) {
  const outOfFive = score / 2
  return (
    <div className={cn('flex items-center gap-1.5', className)}>
      <div className="flex" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = Math.max(0, Math.min(1, outOfFive - i))
          return (
            <span key={i} className="relative">
              <Star className="size-4 text-muted-foreground/40" />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star className="size-4 fill-primary text-primary" />
              </span>
            </span>
          )
        })}
      </div>
      {showValue && (
        <span className="text-sm font-medium text-foreground">
          {score.toFixed(1)}
          <span className="text-muted-foreground">/10</span>
        </span>
      )}
    </div>
  )
}
