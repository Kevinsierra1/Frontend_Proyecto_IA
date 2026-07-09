import { Link } from 'react-router'
import { Compass } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { EmptyState } from '@/shared/components/feedback/EmptyState'

export function NotFoundPage() {
  return (
    <EmptyState
      icon={<Compass className="size-6" aria-hidden="true" />}
      title="404 — Página no encontrada"
      description="La página que buscas no existe o fue movida a otra ubicación."
      action={
        <Button asChild>
          <Link to="/">Volver al Dashboard</Link>
        </Button>
      }
      className="border-none py-0"
    />
  )
}
