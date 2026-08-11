import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

type SelectFieldProps = {
  id?: string
  value: string
  onChange: (value: string) => void
  options: string[]
  placeholder?: string
  className?: string
}

export function SelectField({
  id,
  value,
  onChange,
  options,
  placeholder = 'Selecciona una opción',
  className,
}: SelectFieldProps) {
  return (
    <div className={cn('relative', className)}>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          'h-11 w-full appearance-none rounded-lg border border-input bg-card px-3.5 pr-10 text-sm text-foreground outline-none transition-colors',
          'focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/25',
          value === '' && 'text-muted-foreground',
        )}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-card text-foreground">
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  )
}
