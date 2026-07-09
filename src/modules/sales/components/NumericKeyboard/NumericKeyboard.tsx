import { Delete } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface NumericKeyboardProps {
  onDigit: (digit: string) => void
  onBackspace: () => void
  onClear: () => void
  className?: string
}

const KEYS = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '00', '0']

/**
 * On-screen numeric keypad for touch registers (FDS-006 §15), used to key in
 * payment amounts without a physical keyboard.
 */
export function NumericKeyboard({ onDigit, onBackspace, onClear, className }: NumericKeyboardProps) {
  return (
    <div className={cn('grid grid-cols-3 gap-2', className)}>
      {KEYS.map((key) => (
        <Button
          key={key}
          type="button"
          variant="outline"
          size="lg"
          className="h-12 text-base font-medium"
          onClick={() => onDigit(key)}
        >
          {key}
        </Button>
      ))}
      <Button
        type="button"
        variant="outline"
        size="lg"
        className="h-12 text-muted-foreground"
        aria-label="Borrar último dígito"
        onClick={onBackspace}
      >
        <Delete className="size-4" />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="lg"
        className="col-span-3 h-9 text-xs text-muted-foreground"
        onClick={onClear}
      >
        Limpiar
      </Button>
    </div>
  )
}
