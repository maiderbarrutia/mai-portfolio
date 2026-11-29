'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

const Contact = dynamic(() => import('./Contact'), { ssr: false })

export default function LazyContact() {
  const [shouldLoad, setShouldLoad] = useState(false)
  const placeholderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = placeholderRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={placeholderRef} style={{ minHeight: '760px' }}>
      {shouldLoad ? <Contact /> : null}
    </div>
  )
}
