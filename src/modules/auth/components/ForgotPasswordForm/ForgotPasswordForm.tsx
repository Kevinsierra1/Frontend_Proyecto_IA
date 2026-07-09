import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Mail } from 'lucide-react'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useForgotPassword } from '@/modules/auth/hooks/use-forgot-password'
import {
  forgotPasswordSchema,
  type TForgotPasswordFormValues,
} from '@/modules/auth/schemas/forgot-password.schema'
import { TextField } from '@/shared/forms/fields'

export function ForgotPasswordForm() {
  const forgotPassword = useForgotPassword()

  const form = useForm<TForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  })

  const onSubmit = (values: TForgotPasswordFormValues) => {
    forgotPassword.mutate(values)
  }

  if (forgotPassword.isSuccess) {
    return (
      <Alert variant="success">
        <AlertDescription>
          Si el correo existe en nuestro sistema, te enviamos un enlace para restablecer tu
          contraseña.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
        {forgotPassword.isError && (
          <Alert variant="error">
            <AlertDescription>{forgotPassword.error.message}</AlertDescription>
          </Alert>
        )}

        <TextField
          control={form.control}
          name="email"
          type="email"
          label="Correo"
          placeholder="nombre@smartliquor.com"
          icon={<Mail className="size-4" aria-hidden="true" />}
          autoComplete="email"
          autoFocus
          required
        />

        <Button type="submit" fullWidth loading={forgotPassword.isPending}>
          Enviar enlace
        </Button>
      </form>
    </Form>
  )
}
