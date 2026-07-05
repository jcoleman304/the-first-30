import SafetyFooter from './SafetyFooter'

// Even the transient loading state keeps the safety footer present, so crisis routing
// is never absent from the screen. Spec §2/§11.
export default function Loading() {
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <div className="flex flex-1 flex-col items-center justify-center gap-3 text-grey">
        <svg width="40" height="40" viewBox="0 0 64 64" aria-hidden="true" className="animate-pulse">
          <circle cx="32" cy="34" r="12" fill="#FDCD3D" />
          <path
            d="M8 44 Q32 32 56 44"
            fill="none"
            stroke="#2785CF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
        <span className="sr-only">Loading</span>
      </div>
      <SafetyFooter />
    </div>
  )
}
