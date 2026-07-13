import { BottleWine, Grape, Martini, Wine, type LucideIcon } from 'lucide-react'

import { cn } from '@/lib/utils'

interface PatternIcon {
  Icon: LucideIcon
  top: string
  left: string
  size: number
  rotate: number
}

// Fixed, hand-placed scatter (not random) so the pattern never shifts between renders — an
// asymmetric layout reads as an intentional motif instead of a mechanical repeating grid.
const ICONS: PatternIcon[] = [
  { Icon: Wine, top: '4%', left: '10%', size: 40, rotate: -14 },
  { Icon: Grape, top: '9%', left: '84%', size: 32, rotate: 10 },
  { Icon: BottleWine, top: '18%', left: '40%', size: 52, rotate: 8 },
  { Icon: Martini, top: '15%', left: '64%', size: 30, rotate: -6 },
  { Icon: Wine, top: '30%', left: '94%', size: 28, rotate: 18 },
  { Icon: BottleWine, top: '36%', left: '4%', size: 36, rotate: -10 },
  { Icon: Grape, top: '46%', left: '28%', size: 30, rotate: -4 },
  { Icon: Martini, top: '41%', left: '54%', size: 44, rotate: 12 },
  { Icon: Wine, top: '55%', left: '78%', size: 36, rotate: -8 },
  { Icon: BottleWine, top: '63%', left: '16%', size: 46, rotate: 6 },
  { Icon: Grape, top: '59%', left: '48%', size: 26, rotate: 16 },
  { Icon: Martini, top: '71%', left: '90%', size: 32, rotate: -12 },
  { Icon: Wine, top: '80%', left: '32%', size: 30, rotate: 10 },
  { Icon: BottleWine, top: '85%', left: '62%', size: 40, rotate: -6 },
  { Icon: Grape, top: '92%', left: '6%', size: 28, rotate: 8 },
  { Icon: Martini, top: '94%', left: '74%', size: 34, rotate: -10 },
]

export interface BottlePatternProps {
  className?: string
}

/**
 * Very low-opacity scatter of bottle/glass/grape motifs used as a subtle backdrop behind the admin
 * and storefront layouts. Icons inherit `currentColor` from `text-foreground`, so light/dark themes
 * need no separate assets — same icon set already used throughout the app (lucide-react), just
 * enlarged and faded instead of a separate illustration.
 */
export function BottlePattern({ className }: BottlePatternProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none fixed inset-0 overflow-hidden select-none', className)}
    >
      {ICONS.map(({ Icon, top, left, size, rotate }, index) => (
        <Icon
          key={index}
          strokeWidth={1.5}
          className="absolute text-foreground/15"
          style={{ top, left, width: size, height: size, transform: `rotate(${rotate}deg)` }}
        />
      ))}
    </div>
  )
}
