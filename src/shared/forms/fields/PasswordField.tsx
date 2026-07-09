import * as React from 'react'
import type { Control, FieldPath, FieldValues } from 'react-hook-form'
import { Eye, EyeOff, Lock } from 'lucide-react'

import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export interface PasswordFieldProps<TFieldValues extends FieldValues> {
  control: Control<TFieldValues>
  name: FieldPath<TFieldValues>
  label?: string
  placeholder?: string
  helperText?: string
  required?: boolean
  disabled?: boolean
  autoComplete?: string
  className?: string
  showCapsLockHint?: boolean
}

export function PasswordField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  helperText,
  required,
  disabled,
  autoComplete = 'current-password',
  className,
  showCapsLockHint = true,
}: PasswordFieldProps<TFieldValues>) {
  const [visible, setVisible] = React.useState(false)
  const [capsLockOn, setCapsLockOn] = React.useState(false)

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
                <Lock className="size-4" aria-hidden="true" />
              </span>
              <Input
                {...field}
                value={field.value ?? ''}
                type={visible ? 'text' : 'password'}
                placeholder={placeholder}
                disabled={disabled}
                autoComplete={autoComplete}
                className="pr-9 pl-9"
                onKeyUp={(event) => {
                  if (showCapsLockHint) {
                    setCapsLockOn(event.getModifierState('CapsLock'))
                  }
                }}
              />
              <button
                type="button"
                onClick={() => setVisible((current) => !current)}
                className="absolute inset-y-0 right-3 flex items-center text-muted-foreground transition-colors hover:text-foreground"
                aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </FormControl>
          {showCapsLockHint && capsLockOn && (
            <p className="text-xs text-warning">Bloq Mayús está activado.</p>
          )}
          {helperText && <FormDescription>{helperText}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
