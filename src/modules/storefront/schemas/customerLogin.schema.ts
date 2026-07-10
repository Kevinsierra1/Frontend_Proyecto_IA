import { z } from 'zod'

export const customerLoginSchema = z.object({
  email: z
    .string()
    .min(1, 'El correo es obligatorio.')
    .email('Ingresa un correo electrónico válido.'),
  password: z.string().min(1, 'La contraseña es obligatoria.'),
})

export type TCustomerLoginFormValues = z.infer<typeof customerLoginSchema>
