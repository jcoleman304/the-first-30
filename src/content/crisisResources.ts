// Single source of truth for crisis routing. Reused on every crisis screen and in the
// permanent safety footer. All contact uses the device's NATIVE dialer / SMS — the app
// never contacts anyone, never monitors in real time, never dispatches help. Spec §2, §6.

export interface CrisisResource {
  label: string
  /** Display string, e.g. "988" or "1-800-662-4357" */
  number: string
  /** Native telephone link */
  tel: string
  /** Native SMS link, when the service supports text */
  sms?: string
  note: string
}

export const CRISIS_911: CrisisResource = {
  label: 'Emergency (911)',
  number: '911',
  tel: 'tel:911',
  note: 'Immediate danger or a medical emergency.',
}

export const CRISIS_988: CrisisResource = {
  label: 'Suicide & Crisis Lifeline',
  number: '988',
  tel: 'tel:988',
  sms: 'sms:988',
  note: 'Call or text, 24/7, free and confidential.',
}

export const CRISIS_SAMHSA: CrisisResource = {
  label: 'SAMHSA National Helpline',
  number: '1-800-662-4357',
  tel: 'tel:1-800-662-4357',
  note: 'Free, confidential treatment referral and information, 24/7.',
}

// External meeting search — link OUT only, no in-app meeting data. Spec §3 (Phase 2 note).
export const MEETING_SEARCH = [
  { label: 'Find an NA meeting', url: 'https://www.na.org/meetingsearch/' },
  { label: 'Find an AA meeting', url: 'https://www.aa.org/find-aa' },
]

export const ALL_CRISIS: CrisisResource[] = [CRISIS_911, CRISIS_988, CRISIS_SAMHSA]
