import { ServerCrash } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { EmptyState } from '@/shared/components/feedback/EmptyState'

export function ServerErrorPage() {
  return (
    <EmptyState
      icon={<ServerCrash className="size-6" aria-hidden="true" />}
      title="500 — Error interno"
      description="Ocurrió un problema inesperado en el servidor. Intenta nuevamente en unos minutos."
      action={<Button onClick={() => window.location.reload()}>Reintentar</Button>}
      className="border-none py-0"
    />
  )
}
