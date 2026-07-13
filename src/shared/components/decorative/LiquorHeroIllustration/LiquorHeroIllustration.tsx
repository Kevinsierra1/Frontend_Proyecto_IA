import { BottleWine, Grape, Martini } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface LiquorHeroIllustrationProps {
  className?: string
}

/**
 * Decorative "still life" cluster for the auth screen's dark side panel — built from the same
 * lucide glyphs used everywhere else in the app (BottleWine/Grape/Martini), scaled up and layered
 * with a soft premium-gold glow, rather than a separate custom illustration asset.
 */
export function LiquorHeroIllustration({ className }: LiquorHeroIllustrationProps) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none relative flex items-center justify-center', className)}>
      <div className="absolute size-72 rounded-full bg-premium/30 blur-3xl" />

      <Grape strokeWidth={1.25} className="absolute top-2 -left-6 size-24 rotate-[-12deg] text-white/30" />
      <Martini strokeWidth={1.25} className="absolute -right-2 bottom-4 size-28 rotate-[10deg] text-white/35" />
      <BottleWine
        strokeWidth={1.25}
        className="relative size-56 text-premium drop-shadow-[0_0_55px_rgba(201,162,39,0.55)]"
      />
    </div>
  )
}
