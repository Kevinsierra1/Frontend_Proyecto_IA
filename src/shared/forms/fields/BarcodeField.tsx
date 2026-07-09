import { Barcode } from 'lucide-react'
import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export interface BarcodeFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  placeholder?: string
  helperText?: string
  disabled?: boolean
  autoFocus?: boolean
  /** Fired when Enter is pressed, matching how most barcode scanners submit input. */
  onScan?: (value: string) => void
  className?: string
}

/**
 * Text input tuned for barcode scanning: monospaced, selects its full
 * contents on focus (so a scanner's next read cleanly overwrites it), and
 * exposes `onScan` for the Enter keystroke scanners emit after each read.
 */
export function BarcodeField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder = 'Escanea o escribe el código',
  helperText,
  disabled,
  autoFocus,
  onScan,
  className,
}: BarcodeFieldProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label && <FormLabel>{label}</FormLabel>}
          <FormControl>
            <div className="relative">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                <Barcode className="size-4" aria-hidden="true" />
              </span>
              <Input
                {...field}
                value={field.value ?? ''}
                placeholder={placeholder}
                disabled={disabled}
                autoFocus={autoFocus}
                autoComplete="off"
                className="pl-9 font-mono tracking-wide"
                onFocus={(event) => event.target.select()}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    onScan?.(event.currentTarget.value)
                  }
                }}
              />
            </div>
          </FormControl>
          {helperText && <FormDescription>{helperText}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
