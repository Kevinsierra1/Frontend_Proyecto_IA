import { isRouteErrorResponse, useRouteError } from 'react-router'
import { ServerCrash } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { EmptyState } from '@/shared/components/feedback/EmptyState'

export function RootErrorBoundary() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? error.statusText
    : 'Ocurrió un error inesperado en la aplicación.'

  return (
    <div className="flex min-h-svh items-center justify-center bg-background px-6">
      <EmptyState
        icon={<ServerCrash className="size-6" aria-hidden="true" />}
        title="Algo salió mal"
        description={message}
        action={<Button onClick={() => window.location.assign('/')}>Volver al inicio</Button>}
        className="border-none"
      />
    </div>
  )
}
