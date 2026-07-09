import { Link } from 'react-router'
import { ShieldAlert } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { EmptyState } from '@/shared/components/feedback/EmptyState'

export function ForbiddenPage() {
  return (
    <EmptyState
      icon={<ShieldAlert className="size-6" aria-hidden="true" />}
      title="403 — Acceso denegado"
      description="No tienes permisos suficientes para ver este contenido. Contacta a un administrador si crees que esto es un error."
      action={
        <Button asChild>
          <Link to="/">Volver al Dashboard</Link>
        </Button>
      }
      className="border-none py-0"
    />
  )
}
