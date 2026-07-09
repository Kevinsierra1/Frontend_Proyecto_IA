import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  CUSTOMER_FORM_DEFAULT_VALUES,
  customerSchema,
  type TCustomerFormValues,
} from '@/modules/customers/schemas/customer.schema'
import { AddressTab } from './AddressTab'
import { CommercialTab } from './CommercialTab'
import { ContactTab } from './ContactTab'
import { PersonalInfoTab } from './PersonalInfoTab'

export interface CustomerFormProps {
  defaultValues?: TCustomerFormValues
  onSubmit: (values: TCustomerFormValues) => void
  isSubmitting?: boolean
  submitLabel?: string
}

const TABS = [
  { value: 'personal', label: 'Información Personal' },
  { value: 'contact', label: 'Contacto' },
  { value: 'address', label: 'Dirección' },
  { value: 'commercial', label: 'Comercial' },
] as const

/** Create/Edit customer form, split into tabs (FDS-008 §3). */
export function CustomerForm({
  defaultValues = CUSTOMER_FORM_DEFAULT_VALUES,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Guardar cliente',
}: CustomerFormProps) {
  const navigate = useNavigate()

  const form = useForm<TCustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues,
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
        <Tabs defaultValue="personal">
          <TabsList className="w-full flex-wrap sm:w-auto">
            {TABS.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="mt-6 rounded-card border bg-card p-6">
            <TabsContent value="personal">
              <PersonalInfoTab control={form.control} />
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
