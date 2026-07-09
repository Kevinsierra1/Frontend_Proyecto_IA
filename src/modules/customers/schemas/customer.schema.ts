import { z } from 'zod'

import { ECustomerDocumentType, ECustomerStatus } from '@/modules/customers/types/customer.types'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const customerSchema = z.object({
  // Información Personal
  document: z.string().min(1, 'El documento es obligatorio.').max(30),
  documentType: z.enum(ECustomerDocumentType),
  firstName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.').max(100),
  lastName: z.string().min(2, 'Los apellidos deben tener al menos 2 caracteres.').max(100),
  birthDate: z.date().nullable(),
  status: z.enum(ECustomerStatus),

  // Contacto
  phone: z.string().max(20).nullable(),
  mobile: z.string().max(20).nullable(),
  email: z
    .string()
    .nullable()
    .refine((value) => !value || EMAIL_PATTERN.test(value), { message: 'Correo electrónico inválido.' }),

  // Dirección
  country: z.string().max(100).nullable(),
  department: z.string().max(100).nullable(),
  city: z.string().max(100).nullable(),
  address: z.string().max(200).nullable(),

  // Comercial
  isFrequent: z.boolean(),
  creditLimit: z.number().min(0, 'El cupo de crédito no puede ser negativo.').nullable(),
  notes: z.string().max(1000).nullable(),
})

export type TCustomerFormValues = z.infer<typeof customerSchema>

export const CUSTOMER_FORM_DEFAULT_VALUES: TCustomerFormValues = {
  document: '',
  documentType: ECustomerDocumentType.CC,
  firstName: '',
  lastName: '',
  birthDate: null,
  status: ECustomerStatus.ACTIVE,
  phone: null,
  mobile: null,
  email: null,
  country: null,
  department: null,
  city: null,
  address: null,
  isFrequent: false,
  creditLimit: null,
  notes: null,
}
