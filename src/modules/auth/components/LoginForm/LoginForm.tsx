import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Mail } from 'lucide-react'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useLogin } from '@/modules/auth/hooks/use-login'
import { loginSchema, type TLoginFormValues } from '@/modules/auth/schemas/login.schema'
import { CheckboxField, PasswordField, TextField } from '@/shared/forms/fields'
import { ApiError } from '@/utils/api-error'

export function LoginForm() {
  const login = useLogin()

  const form = useForm<TLoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      rememberMe: false,
    },
  })

  const onSubmit = (values: TLoginFormValues) => {
    login.mutate(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
        {login.isError && (
          <Alert variant="error">
            <AlertDescription>
              {login.error instanceof ApiError
                ? 'Correo o contraseña incorrectos.'
                : login.error.message}
            </AlertDescription>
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

        <PasswordField
          control={form.control}
          name="password"
          label="Contraseña"
          placeholder="••••••••"
          autoComplete="current-password"
          required
        />

        <div className="flex items-center justify-between">
          <CheckboxField control={form.control} name="rememberMe" label="Recordarme" />
          <Link
            to="/forgot-password"
            className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
          >
            Recuperar contraseña
          </Link>
        </div>

        <Button type="submit" fullWidth loading={login.isPending}>
          {login.isPending ? 'Ingresando...' : 'Iniciar sesión'}
        </Button>
      </form>
    </Form>
  )
}
