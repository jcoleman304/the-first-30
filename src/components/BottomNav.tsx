import { NavLink } from 'react-router-dom'

const items = [
  { to: '/home', label: 'Today', icon: SunIcon },
  { to: '/journal', label: 'Journal', icon: BookIcon },
  { to: '/inventory', label: 'Inventory', icon: MoonIcon },
  { to: '/settings', label: 'Settings', icon: GearIcon },
]

export default function BottomNav() {
  return (
    <nav
      aria-label="Primary"
      className="border-t border-blue-tint bg-white/95 backdrop-blur"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium transition ${
                  isActive ? 'text-blue-primary' : 'text-grey'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon active={isActive} />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function base(active: boolean) {
  return {
    width: 22,
    height: 22,
    fill: 'none',
    stroke: active ? '#2785CF' : '#5A6B78',
    strokeWidth: 1.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
}

function SunIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" {...base(active)} aria-hidden="true">
      <circle cx="12" cy="14" r="4" />
      <path d="M12 4v2M5 9l1.5 1.5M19 9l-1.5 1.5M3 18h18" />
    </svg>
  )
}
function BookIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" {...base(active)} aria-hidden="true">
      <path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Z" />
      <path d="M17 4h2v13" />
    </svg>
  )
}
function MoonIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" {...base(active)} aria-hidden="true">
      <path d="M20 14.5A7.5 7.5 0 1 1 9.5 4a6 6 0 0 0 10.5 10.5Z" />
    </svg>
  )
}
function GearIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" {...base(active)} aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2M6 6l1.4 1.4M16.6 16.6L18 18M18 6l-1.4 1.4M7.4 16.6L6 18" />
    </svg>
  )
}
