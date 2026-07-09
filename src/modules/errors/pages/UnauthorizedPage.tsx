import { Link } from 'react-router'
import { Lock } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { EmptyState } from '@/shared/components/feedback/EmptyState'

export function UnauthorizedPage() {
  return (
    <EmptyState
      icon={<Lock className="size-6" aria-hidden="true" />}
      title="401 — Sesión requerida"
      description="Tu sesión expiró o no has iniciado sesión. Vuelve a ingresar para continuar."
      action={
        <Button asChild>
          <Link to="/login">Iniciar sesión</Link>
        </Button>
      }
      className="border-none py-0"
    />
  )
}
