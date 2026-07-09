import { Barcode, Loader2 } from 'lucide-react'
import { forwardRef } from 'react'

import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export interface BarcodeInputProps {
  value: string
  onChange: (value: string) => void
  /** Fired when Enter is pressed, matching how barcode scanners submit input. */
  onScan: (value: string) => void
  placeholder?: string
  loading?: boolean
  disabled?: boolean
  autoFocus?: boolean
  className?: string
}

/**
 * Standalone search input for the POS (FDS-006 §4): monospaced, selects its
 * full contents on focus so the next scanner read cleanly overwrites it, and
 * submits via Enter. Unlike `BarcodeField`, this is not bound to a form —
 * the POS search box is local component state, not part of a submitted form.
 */
export const BarcodeInput = forwardRef<HTMLInputElement, BarcodeInputProps>(
  ({ value, onChange, onScan, placeholder = 'Buscar producto o escanear código...', loading, disabled, autoFocus, className }, ref) => {
    return (
      <div className={cn('relative', className)}>
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
          <Barcode className="size-4" aria-hidden="true" />
        </span>
        <Input
          ref={ref}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          autoFocus={autoFocus}
          autoComplete="off"
          className="h-11 pl-9 pr-9 font-mono tracking-wide"
          onFocus={(event) => event.target.select()}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              onScan(event.currentTarget.value)
            }
          }}
        />
        {loading && (
          <span className="absolute inset-y-0 right-3 flex items-center text-muted-foreground">
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          </span>
        )}
      </div>
    )
  },
)

BarcodeInput.displayName = 'BarcodeInput'
