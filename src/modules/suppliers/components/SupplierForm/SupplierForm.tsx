import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  SUPPLIER_FORM_DEFAULT_VALUES,
  supplierSchema,
  type TSupplierFormValues,
} from '@/modules/suppliers/schemas/supplier.schema'
import { AddressTab } from './AddressTab'
import { CommercialTab } from './CommercialTab'
import { ContactTab } from './ContactTab'
import { GeneralInfoTab } from './GeneralInfoTab'

export interface SupplierFormProps {
  defaultValues?: TSupplierFormValues
  onSubmit: (values: TSupplierFormValues) => void
  isSubmitting?: boolean
  submitLabel?: string
}

const TABS = [
  { value: 'general', label: 'Información General' },
  { value: 'contact', label: 'Contacto' },
  { value: 'address', label: 'Dirección' },
  { value: 'commercial', label: 'Comercial' },
] as const

/** Create/Edit supplier form, split into tabs (FDS-008 §5). */
export function SupplierForm({
  defaultValues = SUPPLIER_FORM_DEFAULT_VALUES,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Guardar proveedor',
}: SupplierFormProps) {
  const navigate = useNavigate()

  const form = useForm<TSupplierFormValues>({
    resolver: zodResolver(supplierSchema),
    defaultValues,
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        <Tabs defaultValue="general">
          <TabsList className="w-full flex-wrap sm:w-auto">
            {TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="mt-6 rounded-card border bg-card p-6">
            <TabsContent value="general">
              <GeneralInfoTab control={form.control} />
            </TabsContent>
            <TabsContent value="contact">
              <ContactTab control={form.control} />
            </TabsContent>
            <TabsContent value="address">
              <AddressTab control={form.control} />
            </TabsContent>
            <TabsContent value="commercial">
              <CommercialTab control={form.control} />
            </TabsContent>
          </div>
        </Tabs>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button type="submit" loading={isSubmitting}>
            {submitLabel}
          </Button>
        </div>
      </form>
    </Form>
  )
}
