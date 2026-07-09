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

export interface PercentageFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  placeholder?: string
  helperText?: string
  required?: boolean
  disabled?: boolean
  min?: number
  max?: number
  className?: string
}

/** Percentage input for IVA, descuentos and comisiones. Value is a plain `number` (e.g. `19` for 19%). */
export function PercentageField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder = '0',
  helperText,
  required,
  disabled,
  min = 0,
  max = 100,
  className,
}: PercentageFieldProps<TFieldValues>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          {label && (
            <FormLabel>
              {label}
              {required && <span aria-hidden="true" className="text-destructive">*</span>}
            </FormLabel>
          )}
          <FormControl>
            <div className="relative">
              <Input
                type="number"
                inputMode="decimal"
                placeholder={placeholder}
                disabled={disabled}
                min={min}
                max={max}
                step="0.01"
                className="pr-8"
                value={field.value ?? ''}
                onChange={(event) =>
                  field.onChange(event.target.value === '' ? null : Number(event.target.value))
                }
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-muted-foreground">
                %
              </span>
            </div>
          </FormControl>
          {helperText && <FormDescription>{helperText}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
