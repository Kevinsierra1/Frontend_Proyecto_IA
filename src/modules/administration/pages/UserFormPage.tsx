import { useParams } from 'react-router'

import { UserForm } from '@/modules/administration/components'
import { useCreateUser, useUpdateUser, useUser } from '@/modules/administration/hooks'
import { USER_FORM_DEFAULT_VALUES } from '@/modules/administration/schemas/user.schema'
import { FormSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'

export function UserFormPage() {
  const { id } = useParams<{ id: string }>()
  const isEditMode = Boolean(id)

  const { data: user, isLoading } = useUser(id)
  const createUser = useCreateUser()
  const updateUser = useUpdateUser(id ?? '')

  const mutation = isEditMode ? updateUser : createUser

  return (
    <div className="space-y-6">
      <PageHeader
        title={isEditMode ? 'Editar usuario' : 'Nuevo usuario'}
        description={
          isEditMode ? 'Actualiza la información del usuario.' : 'Completa la información del usuario por secciones.'
        }
      />

      <Content>
        {isEditMode && isLoading ? (
          <FormSkeleton fields={6} />
        ) : (
          <UserForm
            isEditMode={isEditMode}
            defaultValues={
              user
                ? {
                    ...USER_FORM_DEFAULT_VALUES,
                    firstName: user.firstName,
                    lastName: user.lastName,
                    document: user.document,
                    phone: user.phone,
                    email: user.email,
                    username: user.username,
                    roleId: user.roleId,
                    status: user.status,
                    mustChangePassword: user.mustChangePassword,
                    twoFactorEnabled: user.twoFactorEnabled,
                  }
                : undefined
            }
            onSubmit={(values) => mutation.mutate(values)}
            isSubmitting={mutation.isPending}
            submitLabel={isEditMode ? 'Guardar cambios' : 'Crear usuario'}
          />
        )}
      </Content>
    </div>
  )
}
