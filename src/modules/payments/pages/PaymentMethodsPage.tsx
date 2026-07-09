import * as React from 'react'
import { Pencil, Plus } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { EmptyState } from '@/shared/components/feedback/EmptyState'
import { TableSkeleton } from '@/shared/components/feedback/Skeletons'
import { Content, PageHeader } from '@/shared/layout'
import { PaymentMethodDialog } from '@/modules/payments/components'
import { PAYMENT_METHOD_TYPE_LABEL } from '@/modules/payments/constants/payments.constants'
import { usePaymentMethods, useTogglePaymentMethod } from '@/modules/payments/hooks'
import type { IPaymentMethodConfig } from '@/modules/payments/types/payment-method.types'

export function PaymentMethodsPage() {
  const { data: methods = [], isLoading } = usePaymentMethods()
  const toggleMethod = useTogglePaymentMethod()

  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [methodToEdit, setMethodToEdit] = React.useState<IPaymentMethodConfig | null>(null)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Métodos de Pago"
        description="Configura los métodos de pago disponibles en el punto de venta."
        actions={
          <Button
            leftIcon={<Plus className="size-4" />}
            onClick={() => {
              setMethodToEdit(null)
              setDialogOpen(true)
            }}
          >
            Nuevo método
          </Button>
        }
      />

      <Content>
        <div className="rounded-card border bg-card">
          {isLoading ? (
            <div className="p-6">
              <TableSkeleton rows={4} columns={4} />
            </div>
          ) : methods.length === 0 ? (
            <EmptyState
              className="border-none"
              title="Aún no hay métodos de pago configurados."
              description="Crea el primero para habilitarlo en el POS."
              action={<Button onClick={() => setDialogOpen(true)}>Crear primer método</Button>}
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Comisión</TableHead>
                  <TableHead>Habilitado</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {methods.map((method) => (
                  <TableRow key={method.id}>
                    <TableCell className="font-medium text-foreground">{method.name}</TableCell>
                    <TableCell>
                      <Badge variant="neutral">{PAYMENT_METHOD_TYPE_LABEL[method.type]}</Badge>
                    </TableCell>
                    <TableCell>{method.fee !== null ? `${method.fee}%` : '—'}</TableCell>
                    <TableCell>
                      <Switch
                        checked={method.enabled}
                        onCheckedChange={(enabled) => toggleMethod.mutate({ id: method.id, enabled })}
                        aria-label={`${method.enabled ? 'Deshabilitar' : 'Habilitar'} ${method.name}`}
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Editar ${method.name}`}
                        onClick={() => {
                          setMethodToEdit(method)
                          setDialogOpen(true)
                        }}
                      >
                        <Pencil className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </Content>

      <PaymentMethodDialog open={dialogOpen} onOpenChange={setDialogOpen} method={methodToEdit} />
    </div>
  )
}
