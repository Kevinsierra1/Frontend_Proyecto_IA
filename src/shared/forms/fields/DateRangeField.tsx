import type { Control, FieldPath, FieldValues } from 'react-hook-form'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { DateRangePicker } from '@/shared/inputs/DateRangePicker'

export interface DateRangeFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  helperText?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  minDate?: Date
  maxDate?: Date
  className?: string
}

export function DateRangeField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  helperText,
  placeholder,
  required,
  disabled,
  minDate,
  maxDate,
  className,
}: DateRangeFieldProps<TFieldValues>) {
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
            <DateRangePicker
              value={field.value ?? { from: null, to: null }}
              onChange={field.onChange}
              placeholder={placeholder}
              disabled={disabled}
              minDate={minDate}
              maxDate={maxDate}
            />
          </FormControl>
          {helperText && <FormDescription>{helperText}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
