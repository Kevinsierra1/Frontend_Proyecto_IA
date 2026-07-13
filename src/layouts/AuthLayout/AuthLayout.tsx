import { Outlet } from 'react-router'
import { GlassWater } from 'lucide-react'

import { LiquorHeroIllustration } from '@/shared/components/decorative'

const APP_VERSION = 'v1.0.0'

export function AuthLayout() {
  return (
    <div className="grid min-h-svh lg:grid-cols-[45%_1fr]">
      <div className="relative hidden overflow-hidden bg-sidebar lg:block">
        <div
          className="absolute inset-0 animate-slow-zoom bg-cover bg-center"
          style={{
            backgroundImage:
              'radial-gradient(circle at 30% 20%, color-mix(in oklch, var(--premium) 22%, transparent) 0%, transparent 45%), radial-gradient(circle at 80% 90%, color-mix(in oklch, var(--premium) 12%, transparent) 0%, transparent 50%), linear-gradient(160deg, #0c0c0e 0%, #17171a 45%, #0c0c0e 100%)',
          }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/40" />

        <div className="relative flex h-full flex-col p-12 text-white">
          <div className="flex items-center gap-2">
            <GlassWater className="size-6 text-premium" aria-hidden="true" />
            <span className="text-lg font-semibold tracking-tight">SmartLiquor ERP</span>
          </div>

          <div className="flex flex-1 items-center justify-center">
            <LiquorHeroIllustration className="size-72" />
          </div>

          <blockquote className="max-w-md space-y-3">
            <p className="text-2xl leading-snug font-medium text-balance">
              Precisión, elegancia y control total para la operación de tu licorera.
            </p>
            <footer className="text-sm text-white/60">
              Administración integral · Inventario · Ventas · Compras
            </footer>
          </blockquote>
        </div>
      </div>

      <div className="flex min-h-svh flex-col items-center justify-center gap-8 px-6 py-12 sm:px-10">
        <Outlet />
        <p className="text-xs text-muted-foreground">SmartLiquor ERP {APP_VERSION}</p>
      </div>
    </div>
  )
}
