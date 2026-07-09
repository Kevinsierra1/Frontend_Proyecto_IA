import { z } from 'zod'

import { ESupplierStatus } from '@/modules/suppliers/types/supplier.types'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const supplierSchema = z.object({
  // Información General
  nit: z.string().min(1, 'El NIT es obligatorio.').max(30),
  name: z.string().min(2, 'La razón social debe tener al menos 2 caracteres.').max(150),
  contactName: z.string().max(100).nullable(),
  status: z.enum(ESupplierStatus),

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
  paymentTerms: z.string().max(100).nullable(),
  deliveryTime: z.string().max(100).nullable(),
  notes: z.string().max(1000).nullable(),
})

export type TSupplierFormValues = z.infer<typeof supplierSchema>

export const SUPPLIER_FORM_DEFAULT_VALUES: TSupplierFormValues = {
  nit: '',
  name: '',
  contactName: null,
  status: ESupplierStatus.ACTIVE,
  phone: null,
  mobile: null,
  email: null,
  country: null,
  department: null,
  city: null,
  address: null,
  paymentTerms: null,
  deliveryTime: null,
  notes: null,
}
