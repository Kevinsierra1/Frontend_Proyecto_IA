import * as React from 'react'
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
import { cn } from '@/lib/utils'

export interface TextFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  placeholder?: string
  helperText?: string
  type?: React.HTMLInputTypeAttribute
  icon?: React.ReactNode
  required?: boolean
  disabled?: boolean
  readOnly?: boolean
  autoComplete?: string
  autoFocus?: boolean
  className?: string
  inputClassName?: string
}

export function TextField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  helperText,
  type = 'text',
  icon,
  required,
  disabled,
  readOnly,
  autoComplete,
  autoFocus,
  className,
  inputClassName,
}: TextFieldProps<TFieldValues>) {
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
              {icon && (
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-muted-foreground">
                  {icon}
                </span>
              )}
              <Input
                {...field}
                value={field.value ?? ''}
                type={type}
                placeholder={placeholder}
                disabled={disabled}
                readOnly={readOnly}
                autoComplete={autoComplete}
                autoFocus={autoFocus}
                className={cn(icon && 'pl-9', inputClassName)}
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
