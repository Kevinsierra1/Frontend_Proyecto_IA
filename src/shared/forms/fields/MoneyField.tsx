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
import { formatCurrencyDigits, parseCurrencyInput } from '@/utils/currency'

export interface MoneyFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  placeholder?: string
  helperText?: string
  required?: boolean
  disabled?: boolean
  className?: string
}

/**
 * Currency input for COP amounts. The bound field value is always a plain
 * `number` (e.g. `25000`); formatting with thousands separators and the
 * `$` prefix is display-only.
 */
export function MoneyField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder = '0',
  helperText,
  required,
  disabled,
  className,
}: MoneyFieldProps<TFieldValues>) {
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
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                $
              </span>
              <Input
                inputMode="numeric"
                placeholder={placeholder}
                disabled={disabled}
                className="pl-7"
                value={typeof field.value === 'number' ? formatCurrencyDigits(field.value) : ''}
                onChange={(event) => field.onChange(parseCurrencyInput(event.target.value))}
                onBlur={field.onBlur}
                name={field.name}
                ref={field.ref}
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
