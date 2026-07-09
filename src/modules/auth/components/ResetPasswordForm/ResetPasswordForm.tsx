import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useSearchParams } from 'react-router'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useResetPassword } from '@/modules/auth/hooks/use-reset-password'
import {
  getPasswordStrength,
  resetPasswordSchema,
  type TPasswordStrength,
  type TResetPasswordFormValues,
} from '@/modules/auth/schemas/reset-password.schema'
import { PasswordField } from '@/shared/forms/fields'
import { cn } from '@/lib/utils'

const STRENGTH_LABEL: Record<TPasswordStrength, string> = {
  'muy-debil': 'Muy débil',
  debil: 'Débil',
  media: 'Media',
  fuerte: 'Fuerte',
  excelente: 'Excelente',
}

const STRENGTH_LEVEL: Record<TPasswordStrength, number> = {
  'muy-debil': 1,
  debil: 2,
  media: 3,
  fuerte: 4,
  excelente: 5,
}

const STRENGTH_COLOR: Record<TPasswordStrength, string> = {
  'muy-debil': 'bg-destructive',
  debil: 'bg-warning',
  media: 'bg-warning',
  fuerte: 'bg-success',
  excelente: 'bg-success',
}

export function ResetPasswordForm() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') ?? ''
  const resetPassword = useResetPassword()

  const form = useForm<TResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  const password = form.watch('password')
  const strength = password ? getPasswordStrength(password) : null

  const onSubmit = (values: TResetPasswordFormValues) => {
    resetPassword.mutate({ token, password: values.password })
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
        {resetPassword.isError && (
          <Alert variant="error">
            <AlertDescription>{resetPassword.error.message}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <PasswordField
            control={form.control}
            name="password"
            label="Nueva contraseña"
            autoComplete="new-password"
            showCapsLockHint
            required
          />
          {strength && (
            <div className="space-y-1">
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div
                    key={index}
                    className={cn(
                      'h-1 flex-1 rounded-full bg-muted transition-colors duration-150',
                      index < STRENGTH_LEVEL[strength] && STRENGTH_COLOR[strength],
                    )}
                  />
                ))}
              </div>
              <p className="text-xs text-muted-foreground">{STRENGTH_LABEL[strength]}</p>
            </div>
          )}
        </div>

        <PasswordField
          control={form.control}
          name="confirmPassword"
          label="Confirmar contraseña"
          autoComplete="new-password"
          showCapsLockHint={false}
          required
        />

        <Button type="submit" fullWidth loading={resetPassword.isPending}>
          Restablecer contraseña
        </Button>
      </form>
    </Form>
  )
}
