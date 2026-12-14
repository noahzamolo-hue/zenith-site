'use client'

import { useEffect } from 'react'
import { sendGTMEvent } from '@next/third-parties/google'

/* Tells Google Tag Manager when someone taps a phone number or email link
   anywhere on the site, as `phone_click` and `email_click` events. GTM sends
   these to Analytics as key events. Renders nothing. */
export default function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href]')
      if (!link) return
      const href = link.getAttribute('href') || ''
      const where = link.closest('header')
        ? 'header'
        : link.closest('footer')
          ? 'footer'
          : 'page'
      if (href.startsWith('tel:')) {
        sendGTMEvent({ event: 'phone_click', link_location: where, page_path: window.location.pathname })
      } else if (href.startsWith('mailto:')) {
        sendGTMEvent({ event: 'email_click', link_location: where, page_path: window.location.pathname })
      }
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return null
}
