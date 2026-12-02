import { cn } from '@/lib/cn'

/**
 * Logo All Fill Dev sebagai mask PNG. Warnanya mengikuti `currentColor`,
 * jadi biru di header (`text-logo`) dan putih di footer (`text-logo-light`).
 */
export function Logo({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn('logo-mask h-[38px] w-[54px]', className)} />
}
