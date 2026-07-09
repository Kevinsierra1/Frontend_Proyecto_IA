import * as React from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Ban, CheckCircle, History, KeyRound, Pencil, Power } from 'lucide-react'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ConfirmDialog } from '@/shared/dialogs'
import { CardSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'
import { USER_STATUS_LABEL, USER_STATUS_VARIANT } from '@/modules/administration/constants/admin.constants'
import {
  useActivateUser,
  useBlockUser,
  useDeactivateUser,
  useResetUserPassword,
  useUser,
} from '@/modules/administration/hooks'
import { EUserStatus } from '@/modules/administration/types/user.types'

type TConfirmAction = 'block' | 'deactivate'

export function UserDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { data: user, isLoading } = useUser(id)
  const resetPassword = useResetUserPassword()
  const blockUser = useBlockUser()
  const activateUser = useActivateUser()
  const deactivateUser = useDeactivateUser()

  const [confirmAction, setConfirmAction] = React.useState<TConfirmAction | null>(null)

  if (isLoading || !user) {
    return (
      <div className="space-y-6">
        <PageHeader title="Usuario" />
        <Content>
          <CardSkeleton />
        </Content>
      </div>
    )
  }

  const fullName = `${user.firstName} ${user.lastName}`
  const isConfirmPending = confirmAction === 'block' ? blockUser.isPending : deactivateUser.isPending

  return (
    <div className="space-y-6">
      <PageHeader
        title={fullName}
        description={`@${user.username}`}
        actions={
          <>
            <Button
              variant="outline"
              leftIcon={<Pencil className="size-4" />}
              onClick={() => void navigate(`/admin/users/${user.id}/edit`)}
            >
              Editar
            </Button>
            <Button
              variant="outline"
              leftIcon={<KeyRound className="size-4" />}
              loading={resetPassword.isPending}
              onClick={() => resetPassword.mutate(user.id)}
            >
              Restablecer contraseña
            </Button>
            {user.status !== EUserStatus.ACTIVE && (
              <Button
                variant="outline"
                leftIcon={<CheckCircle className="size-4" />}
                loading={activateUser.isPending}
                onClick={() => activateUser.mutate(user.id)}
              >
                Activar
              </Button>
            )}
            {user.status !== EUserStatus.BLOCKED && (
              <Button variant="danger" leftIcon={<Ban className="size-4" />} onClick={() => setConfirmAction('block')}>
                Bloquear
              </Button>
            )}
            {user.status !== EUserStatus.INACTIVE && (
              <Button
                variant="danger"
                leftIcon={<Power className="size-4" />}
                onClick={() => setConfirmAction('deactivate')}
              >
                Desactivar
              </Button>
            )}
          </>
        }
      />

      <Content>
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="gap-3 py-5 lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">Información</CardTitle>
              <Badge variant={USER_STATUS_VARIANT[user.status]}>{USER_STATUS_LABEL[user.status]}</Badge>
            </CardHeader>
            <CardContent className="grid grid-cols-1 gap-y-3 text-sm sm:grid-cols-2">
              <div>
                <p className="text-muted-foreground">Documento</p>
                <p className="font-medium text-foreground">{user.document ?? '—'}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Teléfono</p>
                <p className="font-medium text-foreground">{user.phone ?? '—'}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Correo</p>
                <p className="font-medium text-foreground">{user.email}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Rol</p>
                <p className="font-medium text-foreground">{user.roleName}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Cambio obligatorio de contraseña</p>
                <p className="font-medium text-foreground">{user.mustChangePassword ? 'Sí' : 'No'}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Autenticación de dos factores</p>
                <p className="font-medium text-foreground">{user.twoFactorEnabled ? 'Activada' : 'Desactivada'}</p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Card className="gap-3 py-5">
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">Acceso</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Último acceso</span>
                  <span className="font-medium text-foreground">
                    {user.lastLoginAt ? format(new Date(user.lastLoginAt), 'd MMM yyyy, HH:mm', { locale: es }) : '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Creado</span>
                  <span className="font-medium text-foreground">
                    {format(new Date(user.createdAt), 'd MMM yyyy', { locale: es })}
                  </span>
                </div>
                <Link
                  to={`/admin/audit?userId=${user.id}`}
                  className="flex items-center gap-1.5 pt-1 text-sm text-primary hover:underline"
                >
                  <History className="size-3.5" /> Ver auditoría del usuario
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </Content>

      <ConfirmDialog
        open={Boolean(confirmAction)}
        onOpenChange={(open) => !open && setConfirmAction(null)}
        title={confirmAction === 'block' ? `¿Bloquear a "${fullName}"?` : `¿Desactivar a "${fullName}"?`}
        description={
          confirmAction === 'block'
            ? 'El usuario no podrá iniciar sesión hasta que sea desbloqueado.'
            : 'El usuario dejará de tener acceso al sistema. Podrás reactivarlo más adelante.'
        }
        confirmLabel={confirmAction === 'block' ? 'Bloquear' : 'Desactivar'}
        loading={isConfirmPending}
        onConfirm={() => {
          const mutation = confirmAction === 'block' ? blockUser : deactivateUser
          mutation.mutate(user.id, { onSuccess: () => setConfirmAction(null) })
        }}
      />
    </div>
  )
}
