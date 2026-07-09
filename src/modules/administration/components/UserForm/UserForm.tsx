import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  USER_FORM_DEFAULT_VALUES,
  userSchema,
  type TUserFormValues,
} from '@/modules/administration/schemas/user.schema'
import { AccountTab } from './AccountTab'
import { PersonalInfoTab } from './PersonalInfoTab'
import { SecurityTab } from './SecurityTab'

export interface UserFormProps {
  defaultValues?: TUserFormValues
  onSubmit: (values: TUserFormValues) => void
  isSubmitting?: boolean
  submitLabel?: string
  isEditMode?: boolean
}

const TABS = [
  { value: 'personal', label: 'Información Personal' },
  { value: 'account', label: 'Cuenta' },
  { value: 'security', label: 'Seguridad' },
] as const

/** Create/Edit user form, split into tabs (FDS-009 §5). */
export function UserForm({
  defaultValues = USER_FORM_DEFAULT_VALUES,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Guardar usuario',
  isEditMode = false,
}: UserFormProps) {
  const navigate = useNavigate()

  const form = useForm<TUserFormValues>({
    resolver: zodResolver(userSchema),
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
            <TabsContent value="account">
              <AccountTab control={form.control} isEditMode={isEditMode} />
            </TabsContent>
            <TabsContent value="security">
              <SecurityTab control={form.control} />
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
