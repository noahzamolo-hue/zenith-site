import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, MapPin, Check } from 'lucide-react'
import { locations, getLocationBySlug } from '@/lib/locations'
import { getLocationDetail } from '@/lib/locationDetails'
import { clinicTypes } from '@/lib/clinicTypes'
import { BUSINESS_ID, SITE_URL } from '@/lib/business'
import EnquirySection from '@/components/contact/EnquirySection'
import HeroFormCard from '@/components/contact/HeroFormCard'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return locations.map(l => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const loc = getLocationBySlug(slug)
  if (!loc) return {}
  return {
    title: loc.metaTitle,
    description: loc.metaDescription,
    alternates: { canonical: `https://zenithfacilitymanagement.com.au/locations/${slug}` },
    openGraph: {
      title: loc.metaTitle,
      description: loc.metaDescription,
      url: `https://zenithfacilitymanagement.com.au/locations/${slug}`,
    },
  }
}

const standardInclusions = [
  'RACGP GP4.1 colour-coded zone cleaning',
  'TGA-approved hospital-grade disinfectants',
  'Photo-documented checklist after every clean',
  'Same dedicated team every visit',
  'After-hours scheduling as standard',
  'Monthly compliance report for your accreditation file',
]

export default async function LocationPage({ params }: Props) {
  const { slug } = await params
  const loc = getLocationBySlug(slug)
  if (!loc) notFound()
  const detail = getLocationDetail(slug)

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zenithfacilitymanagement.com.au' },
      { '@type': 'ListItem', position: 2, name: loc.suburb, item: `https://zenithfacilitymanagement.com.au/locations/${slug}` },
    ],
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Medical Cleaning in ${loc.suburb}`,
    serviceType: 'Medical clinic cleaning',
    description: loc.metaDescription,
    url: `${SITE_URL}/locations/${slug}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'Place', name: `${loc.suburb}, South Australia` },
  }

  const faqSchema = detail?.faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: detail.faqs.map(f => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      }
    : null

  return (
    <div style={{ backgroundColor: '#F7F9FC' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema ? [breadcrumbSchema, serviceSchema, faqSchema] : [breadcrumbSchema, serviceSchema]),
        }}
      />
      {/* Hero */}
      <section
        className="pt-36 pb-20"
        style={{ backgroundColor: '#0D1F3C', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="max-w-6xl mx-auto px-6 lg:px-10 grid lg:grid-cols-[1fr_400px] gap-12 items-start">
          <div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white/70 text-sm mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            All services
          </Link>
          <p
            className="flex items-center gap-2 text-xs font-bold tracking-[0.3em] uppercase mb-4"
            style={{ color: '#2A7FBC' }}
          >
            <MapPin size={13} />
            {loc.region}
          </p>
          <h1
            className="text-white text-4xl md:text-5xl lg:text-[52px] font-bold leading-[1.08] mb-5"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            {loc.headline}
          </h1>
          <p className="text-white/55 text-lg max-w-2xl leading-relaxed">
            RACGP GP4.1 compliant cleaning for {loc.suburb} medical practices — documented, after-hours, and audit-ready.
          </p>
          </div>
          <HeroFormCard
            source={`location-${slug}-top`}
            defaultSuburb={loc.suburb}
          />
        </div>
      </section>

      {/* Intro + local context */}
      <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-14 items-start">
          <div>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#6B7A8D' }}>
              {loc.intro}
            </p>
            <div
              className="rounded-xl p-5"
              style={{ backgroundColor: 'rgba(42,127,188,0.05)', borderLeft: '3px solid #2A7FBC' }}
            >
              <p
                className="text-xs font-bold tracking-wider uppercase mb-2"
                style={{ color: '#2A7FBC' }}
              >
                Local knowledge
              </p>
              <p className="text-sm leading-relaxed" style={{ color: '#4A5568' }}>
                {loc.localContext}
              </p>
            </div>
          </div>

          <div
            className="rounded-2xl p-8"
            style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.07)' }}
          >
            <p
              className="text-xs font-bold tracking-[0.22em] uppercase mb-6"
              style={{ color: '#6B7A8D' }}
            >
              Every {loc.suburb} clean includes
            </p>
            <ul className="space-y-4">
              {standardInclusions.map(point => (
                <li key={point} className="flex gap-3 items-start">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: 'rgba(42,127,188,0.12)' }}
                  >
                    <Check size={11} style={{ color: '#2A7FBC' }} />
                  </div>
                  <span className="text-sm leading-relaxed" style={{ color: '#0D1F3C' }}>
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Local healthcare and access */}
      {detail && (
        <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-10 grid md:grid-cols-[1fr_300px] gap-14 items-start">
            <div>
              <h2
                className="text-2xl md:text-3xl font-bold mb-6"
                style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                Healthcare in {loc.suburb}
              </h2>
              <div className="space-y-5">
                {detail.healthcare.map(para => (
                  <p key={para.slice(0, 40)} className="text-base leading-relaxed" style={{ color: '#4A5568' }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>
            <div
              className="rounded-2xl p-7"
              style={{ backgroundColor: '#ffffff', border: '1px solid rgba(13,31,60,0.07)' }}
            >
              <p
                className="text-xs font-bold tracking-[0.22em] uppercase mb-4"
                style={{ color: '#2A7FBC' }}
              >
                Travel and access
              </p>
              <p className="text-sm leading-relaxed" style={{ color: '#4A5568' }}>
                {detail.access}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Clinic types we service here */}
      <section className="py-16" style={{ backgroundColor: '#F7F9FC', borderTop: '1px solid rgba(13,31,60,0.06)' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <h2
            className="text-2xl md:text-3xl font-bold mb-3"
            style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Clinic types we clean in {loc.suburb}
          </h2>
          <p className="text-sm mb-8" style={{ color: '#6B7A8D' }}>
            Every clinic type has different compliance requirements — see exactly what we do for yours.
          </p>
          <div className="flex flex-wrap gap-3">
            {clinicTypes.map(c => (
              <Link
                key={c.slug}
                href={`/services/${c.slug}`}
                className="text-sm px-4 py-2 rounded-full transition-colors duration-200 hover:border-[#2A7FBC]"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid rgba(13,31,60,0.12)',
                  color: '#0D1F3C',
                }}
              >
                {c.shortName}
              </Link>
            ))}
          </div>
          <p className="text-sm leading-relaxed mt-8" style={{ color: '#4A5568' }}>
            Running a larger multi-room practice? See our page on{' '}
            <Link href="/services/medical-centre" className="font-semibold underline" style={{ color: '#2A7FBC' }}>
              medical centre cleaning in Adelaide
            </Link>
            . Not a clinic? Zenith is also an{' '}
            <Link href="/cleaning-companies-adelaide" className="font-semibold underline" style={{ color: '#2A7FBC' }}>
              Adelaide cleaning company for offices, schools, gyms and other businesses
            </Link>
            , and we work with{' '}
            <Link href="/facility-management-adelaide" className="font-semibold underline" style={{ color: '#2A7FBC' }}>
              facility managers across Adelaide
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Local FAQs */}
      {detail && detail.faqs.length > 0 && (
        <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
          <div className="max-w-3xl mx-auto px-6 lg:px-10">
            <h2
              className="text-2xl md:text-3xl font-bold mb-8"
              style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
            >
              {loc.suburb} medical cleaning questions
            </h2>
            <div className="divide-y" style={{ borderColor: 'rgba(13,31,60,0.08)' }}>
              {detail.faqs.map(f => (
                <div key={f.question} className="py-5">
                  <h3 className="text-base font-semibold mb-2" style={{ color: '#0D1F3C' }}>
                    {f.question}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#4A5568' }}>
                    {f.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Enquiry form on the page */}
      <EnquirySection
        heading={`Practice in ${loc.suburb}? Let's walk your site.`}
        intro="Book a free RACGP GP4.1 compliance walkthrough. We assess every room, hand you a written gap report, and you decide what happens next. No cost, no obligation."
        source={`location-${slug}`}
        defaultSuburb={loc.suburb}
      />

      {/* Nearby areas */}
      <section className="py-16" style={{ backgroundColor: '#F7F9FC', borderTop: '1px solid rgba(13,31,60,0.06)' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <p
            className="text-xs font-bold tracking-[0.22em] uppercase mb-3"
            style={{ color: '#6B7A8D' }}
          >
            Also servicing near {loc.suburb}
          </p>
          <p className="text-sm mb-6" style={{ color: '#9CA3AF' }}>
            {loc.nearbyAreas.map((area, i) => {
              const match = locations.find(l => l.suburb === area)
              return (
                <span key={area}>
                  {i > 0 && ' · '}
                  {match ? (
                    <Link href={`/locations/${match.slug}`} className="underline hover:text-[#2A7FBC]">
                      {area}
                    </Link>
                  ) : (
                    area
                  )}
                </span>
              )
            })}
          </p>
          <div className="flex flex-wrap gap-3">
            {locations
              .filter(l => l.slug !== slug)
              .map(l => (
                <Link
                  key={l.slug}
                  href={`/locations/${l.slug}`}
                  className="text-sm px-4 py-2 rounded-full transition-colors duration-200"
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1px solid rgba(13,31,60,0.12)',
                    color: '#0D1F3C',
                  }}
                >
                  {l.suburb}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  )
}
