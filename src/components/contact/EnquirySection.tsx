import Link from 'next/link'
import { Check } from 'lucide-react'
import ContactForm from '@/components/contact/ContactForm'
import ReviewBadge from '@/components/proof/ReviewBadge'
import StartingPrice from '@/components/proof/StartingPrice'

/* On-page enquiry block for service and suburb pages, so nobody has
   to click away to /contact to book a walkthrough. */
export default function EnquirySection({
  heading,
  intro,
  source,
  defaultSiteType,
  defaultSuburb,
}: {
  heading: string
  intro: string
  source: string
  defaultSiteType?: string
  defaultSuburb?: string
}) {
  return (
    <section id="enquire" className="py-20 scroll-mt-24" style={{ backgroundColor: '#ffffff' }}>
      <div className="max-w-5xl mx-auto px-6 lg:px-10 grid md:grid-cols-5 gap-12 items-start">
        <div className="md:col-span-2">
          <h2
            className="text-3xl font-bold mb-4"
            style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            {heading}
          </h2>
          <p className="text-base leading-relaxed mb-6" style={{ color: '#6B7A8D' }}>
            {intro}
          </p>
          <ul className="space-y-3 mb-8">
            {[
              'Free 30-minute on-site walkthrough',
              'Written gap report, whether or not you sign',
              'First clean free · 12-month fixed rate',
              '24-hour redo guarantee',
            ].map(point => (
              <li key={point} className="flex gap-3 items-start text-sm" style={{ color: '#0D1F3C' }}>
                <Check size={16} className="shrink-0 mt-0.5" style={{ color: '#1F7A5C' }} />
                {point}
              </li>
            ))}
          </ul>
          <div className="mb-6 space-y-2">
            <ReviewBadge />
            <StartingPrice />
          </div>
          <p className="text-sm" style={{ color: '#6B7A8D' }}>
            Want a number first?{' '}
            <Link href="/estimate" style={{ color: '#2A7FBC', fontWeight: 600 }}>
              Get a price estimate
            </Link>
          </p>
        </div>
        <div
          className="md:col-span-3 rounded-2xl p-6 md:p-8"
          style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.07)' }}
        >
          <ContactForm
            source={source}
            compact
            defaultSiteType={defaultSiteType}
            defaultSuburb={defaultSuburb}
          />
        </div>
      </div>
    </section>
  )
}
