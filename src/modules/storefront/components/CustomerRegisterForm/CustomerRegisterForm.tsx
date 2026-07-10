import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { Mail } from 'lucide-react'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { useCustomerRegister } from '@/modules/storefront/hooks'
import {
  customerRegisterSchema,
  type TCustomerRegisterFormValues,
} from '@/modules/storefront/schemas/customerRegister.schema'
import { CUSTOMER_DOCUMENT_TYPE_OPTIONS } from '@/modules/storefront/types/storefront.types'
import { PasswordField, PhoneField, SelectField, TextField } from '@/shared/forms/fields'
import { ApiError } from '@/utils/api-error'

export function CustomerRegisterForm() {
  const register = useCustomerRegister()

  const form = useForm<TCustomerRegisterFormValues>({
    resolver: zodResolver(customerRegisterSchema),
    defaultValues: {
      documentType: 'CedulaCiudadania',
      documentNumber: '',
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: TCustomerRegisterFormValues) => {
    register.mutate(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
        {register.isError && (
          <Alert variant="error">
            <AlertDescription>
              {register.error instanceof ApiError
                ? register.error.message
                : 'No fue posible crear la cuenta.'}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-2 gap-4">
          <SelectField
            control={form.control}
            name="documentType"
            label="Tipo de documento"
            options={[...CUSTOMER_DOCUMENT_TYPE_OPTIONS]}
            required
          />
          <TextField
            control={form.control}
            name="documentNumber"
            label="Número de documento"
            placeholder="1234567890"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <TextField control={form.control} name="firstName" label="Nombre" required autoFocus />
          <TextField control={form.control} name="lastName" label="Apellido" required />
        </div>

        <PhoneField control={form.control} name="phone" label="Teléfono" />

        <TextField
          control={form.control}
          name="email"
          type="email"
          label="Correo"
          placeholder="nombre@correo.com"
          icon={<Mail className="size-4" aria-hidden="true" />}
          autoComplete="email"
          required
        />

        <PasswordField
          control={form.control}
          name="password"
          label="Contraseña"
          placeholder="Mínimo 8 caracteres"
          autoComplete="new-password"
          required
        />

        <Button type="submit" fullWidth loading={register.isPending}>
          {register.isPending ? 'Creando cuenta...' : 'Crear cuenta'}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          ¿Ya tienes cuenta?{' '}
          <Link to="/tienda/login" className="font-medium text-foreground underline-offset-4 hover:underline">
            Inicia sesión
          </Link>
        </p>
      </form>
    </Form>
  )
}
