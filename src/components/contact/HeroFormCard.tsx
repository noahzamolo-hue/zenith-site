import ContactForm from '@/components/contact/ContactForm'

/* The short walkthrough form, as a white card for the top of a page.
   The same form (and the same GHL webhook) as the one at the bottom. */
export default function HeroFormCard({
  source,
  defaultSiteType,
  defaultSuburb,
}: {
  source: string
  defaultSiteType?: string
  defaultSuburb?: string
}) {
  return (
    <div
      id="walkthrough"
      className="rounded-2xl p-6 md:p-7 scroll-mt-28 text-left"
      style={{ backgroundColor: '#ffffff', boxShadow: '0 20px 50px rgba(0,0,0,0.25)' }}
    >
      <p
        className="text-xl font-bold mb-1"
        style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        Book your free walkthrough
      </p>
      <p className="text-sm mb-5" style={{ color: '#6B7A8D' }}>
        30 minutes on site and a written report. No cost, no obligation.
      </p>
      <ContactForm
        source={source}
        compact
        narrow
        defaultSiteType={defaultSiteType}
        defaultSuburb={defaultSuburb}
      />
    </div>
  )
}
