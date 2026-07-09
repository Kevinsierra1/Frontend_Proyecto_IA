import { Phone } from 'lucide-react'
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

export interface PhoneFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  placeholder?: string
  helperText?: string
  required?: boolean
  disabled?: boolean
  className?: string
}

/** Phone number input. Format validation belongs in the Zod schema, not here. */
export function PhoneField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder = '300 000 0000',
  helperText,
  required,
  disabled,
  className,
}: PhoneFieldProps<TFieldValues>) {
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
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <Input
                {...field}
                value={field.value ?? ''}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={placeholder}
                disabled={disabled}
                className="pl-9"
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
