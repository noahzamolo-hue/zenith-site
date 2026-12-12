import Link from 'next/link'
import { Phone, CalendarClock } from 'lucide-react'
import { business } from '@/lib/business'

/* Fixed to the bottom of the screen on phones only: Call and Book. */
export default function MobileActionBar() {
  return (
    <>
      {/* Spacer so the bar never covers the end of the footer */}
      <div className="h-16 md:hidden" aria-hidden />
      <div
        className="fixed bottom-0 inset-x-0 z-50 grid grid-cols-2 md:hidden"
        style={{ backgroundColor: '#0D1F3C', borderTop: '1px solid rgba(255,255,255,0.1)' }}
      >
        <a
          href={`tel:${business.phone}`}
          className="flex items-center justify-center gap-2 py-4 text-white font-semibold text-sm"
        >
          <Phone size={16} />
          Call {business.phoneDisplay}
        </a>
        <Link
          href="/contact"
          className="flex items-center justify-center gap-2 py-4 text-white font-semibold text-sm"
          style={{ backgroundColor: '#2A7FBC' }}
        >
          <CalendarClock size={16} />
          Book walkthrough
        </Link>
      </div>
    </>
  )
}
