import type { ReactNode } from 'react'
import SafetyFooter from './SafetyFooter'
import BottomNav from './BottomNav'

interface Props {
  children: ReactNode
  /** Show the primary bottom nav. Off for onboarding, emergency, and auth flows. */
  nav?: boolean
  /** Constrain content width. Full-bleed screens (splash) can turn this off. */
  contained?: boolean
}

/**
 * The single layout every screen renders through. Guarantees the permanent
 * safety footer is present on EVERY screen (spec §2). Mobile-first, max-w-md.
 */
export default function AppLayout({ children, nav = false, contained = true }: Props) {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <main className="flex-1">
        <div className={contained ? 'mx-auto w-full max-w-md px-4 pb-6 pt-5' : 'w-full'}>
          {children}
        </div>
      </main>
      {nav && <BottomNav />}
      <SafetyFooter />
    </div>
  )
}
