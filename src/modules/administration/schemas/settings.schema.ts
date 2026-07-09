import { z } from 'zod'

export const settingsSchema = z.object({
  company: z.object({
    name: z.string().min(1, 'El nombre de la empresa es obligatorio.').max(150),
    nit: z.string().min(1, 'El NIT es obligatorio.').max(30),
    address: z.string().max(200).nullable(),
    phone: z.string().max(20).nullable(),
    email: z.string().nullable(),
    logoUrl: z.string().nullable(),
  }),
  regional: z.object({
    currency: z.string().min(1, 'Selecciona una moneda.'),
    timezone: z.string().min(1, 'Selecciona una zona horaria.'),
    language: z.string().min(1, 'Selecciona un idioma.'),
    dateFormat: z.string().min(1, 'Selecciona un formato de fecha.'),
  }),
  sales: z.object({
    defaultIvaRate: z.number().min(0).max(100),
    maxDiscount: z.number().min(0).max(100),
    defaultCustomerName: z.string().max(150),
    invoiceNumberingPrefix: z.string().max(10),
  }),
  inventory: z.object({
    globalMinStock: z.number().min(0),
    expirationAlerts: z.boolean(),
    strictAdjustmentApproval: z.boolean(),
  }),
  system: z.object({
    sessionTimeoutMinutes: z.number().min(1, 'Debe ser al menos 1 minuto.'),
    recordsPerPage: z.number().min(5, 'Debe ser al menos 5.').max(100, 'No puede superar 100.'),
    loggingLevel: z.string().min(1, 'Selecciona un nivel de logging.'),
  }),
})

export type TSettingsFormValues = z.infer<typeof settingsSchema>
