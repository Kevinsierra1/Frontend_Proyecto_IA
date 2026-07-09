import { zodResolver } from '@hookform/resolvers/zod'
import { Controller, useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Form } from '@/components/ui/form'
import { PermissionMatrix } from '@/modules/administration/components'
import { useCreateRole, useRole, useUpdateRole } from '@/modules/administration/hooks'
import {
  ROLE_FORM_DEFAULT_VALUES,
  roleSchema,
  type TRoleFormValues,
} from '@/modules/administration/schemas/role.schema'
import { FormSkeleton } from '@/shared/components/feedback/Skeletons'
import { SelectField, TextareaField, TextField } from '@/shared/forms/fields'
import { Content, PageHeader } from '@/shared/layout'
import { ROLE_STATUS_OPTIONS } from '@/modules/administration/constants/admin.constants'

export function RoleFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditMode = Boolean(id)
  const navigate = useNavigate()

  const { data: role, isLoading } = useRole(id)
  const createRole = useCreateRole()
  const updateRole = useUpdateRole(id ?? '')
  const mutation = isEditMode ? updateRole : createRole

  const form = useForm<TRoleFormValues>({
    resolver: zodResolver(roleSchema),
    defaultValues: ROLE_FORM_DEFAULT_VALUES,
    // `role` loads asynchronously and this component never remounts once it
    // arrives, so `values` (which re-syncs the form reactively) is used
    // instead of `defaultValues` (which RHF only reads once, at mount).
    values: role
      ? { name: role.name, description: role.description, status: role.status, permissions: role.permissions }
      : undefined,
  })

  const onSubmit = (values: TRoleFormValues) => {
    mutation.mutate(values)
  }

  if (isEditMode && isLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Rol" />
        <Content>
          <FormSkeleton fields={4} />
        </Content>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEditMode ? 'Editar rol' : 'Nuevo rol'}
        description="Define el nombre del rol y los permisos que otorga por módulo."
      />

      <Content>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Información General</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <TextField control={form.control} name="name" label="Nombre del rol" placeholder="Cajero" required />
                <SelectField control={form.control} name="status" label="Estado" options={ROLE_STATUS_OPTIONS} required />
                <TextareaField
                  control={form.control}
                  name="description"
                  label="Descripción"
                  rows={3}
                  className="sm:col-span-2"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Permisos</CardTitle>
              </CardHeader>
              <CardContent>
                <Controller
                  control={form.control}
                  name="permissions"
                  render={({ field }) => (
                    <PermissionMatrix permissions={field.value} onChange={field.onChange} />
                  )}
                />
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => navigate(-1)} disabled={mutation.isPending}>
                Cancelar
              </Button>
              <Button type="submit" loading={mutation.isPending}>
                {isEditMode ? 'Guardar cambios' : 'Crear rol'}
              </Button>
            </div>
          </form>
        </Form>
      </Content>
    </div>
  )
}
