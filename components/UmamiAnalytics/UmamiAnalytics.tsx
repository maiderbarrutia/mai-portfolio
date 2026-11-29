'use client'

import Script from 'next/script'

type Props = { scriptUrl: string; websiteId: string }

export default function UmamiAnalytics({ scriptUrl, websiteId }: Props) {
  return (
    <Script
      src={scriptUrl}
      data-website-id={websiteId}
      data-auto-track="true"
      data-exclude-search="true"
      data-exclude-hash="true"
      data-do-not-track="true"
      strategy="afterInteractive"
    />
  )
}
