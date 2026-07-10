import { z } from 'zod'

export const customerRegisterSchema = z.object({
  documentType: z.string().min(1, 'Selecciona un tipo de documento.'),
  documentNumber: z.string().min(1, 'El número de documento es obligatorio.'),
  firstName: z.string().min(1, 'El nombre es obligatorio.'),
  lastName: z.string().min(1, 'El apellido es obligatorio.'),
  phone: z.string().optional(),
  email: z
    .string()
    .min(1, 'El correo es obligatorio.')
    .email('Ingresa un correo electrónico válido.'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres.'),
})

export type TCustomerRegisterFormValues = z.infer<typeof customerRegisterSchema>
