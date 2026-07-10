import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Mail } from 'lucide-react'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useCustomerLogin } from '@/modules/storefront/hooks'
import {
  customerLoginSchema,
  type TCustomerLoginFormValues,
} from '@/modules/storefront/schemas/customerLogin.schema'
import { PasswordField, TextField } from '@/shared/forms/fields'
import { ApiError } from '@/utils/api-error'

export function CustomerLoginForm() {
  const login = useCustomerLogin()

  const form = useForm<TCustomerLoginFormValues>({
    resolver: zodResolver(customerLoginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = (values: TCustomerLoginFormValues) => {
    login.mutate(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
        {login.isError && (
          <Alert variant="error">
            <AlertDescription>
              {login.error instanceof ApiError ? login.error.message : 'No fue posible iniciar sesión.'}
            </AlertDescription>
          </Alert>
        )}

        <TextField
          control={form.control}
          name="email"
          type="email"
          label="Correo"
          placeholder="nombre@correo.com"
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

        <Button type="submit" fullWidth loading={login.isPending}>
          {login.isPending ? 'Ingresando...' : 'Iniciar sesión'}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          ¿No tienes cuenta?{' '}
          <Link to="/tienda/registro" className="font-medium text-foreground underline-offset-4 hover:underline">
            Regístrate
          </Link>
        </p>
      </form>
    </Form>
  )
}
