import { z } from 'zod'

export const resendInvoiceSchema = z.object({
  email: z.string().min(1, 'El correo es obligatorio.').email('Correo electrónico inválido.'),
})

export type TResendInvoiceFormValues = z.infer<typeof resendInvoiceSchema>
