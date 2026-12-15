export interface Greeting {
  text: string
  lang: string
  dir?: 'rtl'
}

export const GREETINGS: readonly Greeting[] = [
  { text: 'Hello', lang: 'en' },
  { text: 'வணக்கம்', lang: 'ta' },
  { text: 'नमस्ते', lang: 'hi' },
  { text: 'Hola', lang: 'es' },
]

export const LOADER_TIMING = {
  firstGreetingMs: 450,
  greetingMs: 220,
  welcomeMs: 600,
  maxFontWaitMs: 800,
  exitMs: 800,
} as const

export function greetingDelay(index: number): number {
  return index === 0 ? LOADER_TIMING.firstGreetingMs : LOADER_TIMING.greetingMs
}

export function greetingsDurationMs(count: number = GREETINGS.length): number {
  return Array.from({ length: count }, (_, i) => greetingDelay(i)).reduce((a, b) => a + b, 0)
}

/** The intro plays once per browser session; later loads go straight to the page. */
export const LOADER_SEEN_KEY = 'portfolio:intro-seen'

export function hasSeenLoader(): boolean {
  try {
    return window.sessionStorage.getItem(LOADER_SEEN_KEY) === '1'
  } catch {
    return false
  }
}

export function markLoaderSeen(): void {
  try {
    window.sessionStorage.setItem(LOADER_SEEN_KEY, '1')
  } catch {
    // Storage can be blocked (private mode); the intro then simply plays again next time.
  }
}
