import { z } from 'zod'

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, 'La contraseña debe tener al menos 8 caracteres.')
      .regex(/[A-Z]/, 'Debe incluir al menos una letra mayúscula.')
      .regex(/[0-9]/, 'Debe incluir al menos un número.'),
    confirmPassword: z.string().min(1, 'Confirma tu nueva contraseña.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden.',
    path: ['confirmPassword'],
  })

export type TResetPasswordFormValues = z.infer<typeof resetPasswordSchema>

export type TPasswordStrength = 'muy-debil' | 'debil' | 'media' | 'fuerte' | 'excelente'

export function getPasswordStrength(password: string): TPasswordStrength {
  let score = 0
  if (password.length >= 8) score += 1
  if (password.length >= 12) score += 1
  if (/[A-Z]/.test(password)) score += 1
  if (/[0-9]/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1

  if (score <= 1) return 'muy-debil'
  if (score === 2) return 'debil'
  if (score === 3) return 'media'
  if (score === 4) return 'fuerte'
  return 'excelente'
}
