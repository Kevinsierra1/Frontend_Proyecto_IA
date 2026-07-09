import { z } from 'zod'

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'El correo es obligatorio.')
    .email('Ingresa un correo electrónico válido.'),
})

export type TForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>
