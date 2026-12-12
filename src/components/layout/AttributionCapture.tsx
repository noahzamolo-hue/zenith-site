'use client'

import { useEffect } from 'react'
import { captureAttribution } from '@/lib/attribution'

/* Records where the visitor came from on their first page view. */
export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution()
  }, [])
  return null
}
