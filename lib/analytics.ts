type UmamiEvent = {
  name: string
  data?: Record<string, string | number | boolean>
}

declare global {
  interface Window {
    umami?: { track: (name: string, data?: Record<string, string | number | boolean>) => void }
  }
}

export function trackAnalyticsEvent({ name, data }: UmamiEvent) {
  if (typeof window !== 'undefined' && window.umami) window.umami.track(name, data)
}
