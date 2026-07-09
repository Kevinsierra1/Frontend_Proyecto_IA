import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CompanyTab, InventoryTab, RegionalTab, SalesTab, SystemTab } from '@/modules/administration/components/SettingsForm'
import { useSettings, useUpdateSettings } from '@/modules/administration/hooks'
import { settingsSchema, type TSettingsFormValues } from '@/modules/administration/schemas/settings.schema'
import { FormSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'

const TABS = [
  { value: 'company', label: 'Empresa' },
  { value: 'regional', label: 'Regional' },
  { value: 'sales', label: 'Ventas' },
  { value: 'inventory', label: 'Inventario' },
  { value: 'system', label: 'Sistema' },
] as const

export function SettingsPage() {
  const { data: settings, isLoading } = useSettings()
  const updateSettings = useUpdateSettings()

  const form = useForm<TSettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    values: settings,
  })

  if (isLoading || !settings) {
    return (
      <div className="space-y-6">
        <PageHeader title="Configuración" />
        <Content>
          <FormSkeleton fields={6} />
        </Content>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Configuración" description="Parámetros generales del ERP, agrupados por área." />

      <Content>
        <Form {...form}>
          <form onSubmit={form.handleSubmit((values) => updateSettings.mutate(values))} noValidate className="space-y-6">
            <Tabs defaultValue="company">
              <TabsList className="w-full flex-wrap sm:w-auto">
                {TABS.map((tab) => (
                  <TabsTrigger key={tab.value} value={tab.value}>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              <div className="mt-6 rounded-card border bg-card p-6">
                <TabsContent value="company">
                  <CompanyTab control={form.control} />
                </TabsContent>
                <TabsContent value="regional">
                  <RegionalTab control={form.control} />
                </TabsContent>
                <TabsContent value="sales">
                  <SalesTab control={form.control} />
                </TabsContent>
                <TabsContent value="inventory">
                  <InventoryTab control={form.control} />
                </TabsContent>
                <TabsContent value="system">
                  <SystemTab control={form.control} />
                </TabsContent>
              </div>
            </Tabs>

            <div className="flex justify-end">
              <Button type="submit" loading={updateSettings.isPending}>
                Guardar cambios
              </Button>
            </div>
          </form>
        </Form>
      </Content>
    </div>
  )
}
