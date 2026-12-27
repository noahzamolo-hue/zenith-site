import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react'
import { commercialVerticals, getVerticalBySlug } from '@/lib/commercialVerticals'
import HowItWorks from '@/components/commercial/HowItWorks'
import FaqList from '@/components/commercial/FaqList'
import EnquirySection from '@/components/contact/EnquirySection'
import { business, BUSINESS_ID } from '@/lib/business'
import AreasServed from '@/components/commercial/AreasServed'
import VerticalDeepDive from '@/components/commercial/VerticalDeepDive'

const BASE = 'https://zenithfacilitymanagement.com.au'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return commercialVerticals.map(v => ({ slug: v.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const v = getVerticalBySlug(slug)
  if (!v) return {}
  const url = `${BASE}/commercial-cleaning/${slug}`
  return {
    // Keep the title short enough to show in full in search results: main keyword, then the brand.
    title: { absolute: `${v.metaTitle.split(' | ')[0]} | Zenith Facility Management` },
    description: v.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: v.metaTitle, description: v.metaDescription, url },
  }
}

const trustPoints = ['Same team every visit', 'Photo checklist every clean', '24-hour redo guarantee', '$20M insured']

export default async function VerticalPage({ params }: Props) {
  const { slug } = await params
  const v = getVerticalBySlug(slug)
  if (!v) notFound()

  const url = `${BASE}/commercial-cleaning/${slug}`

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Commercial Cleaning', item: `${BASE}/commercial-cleaning` },
      { '@type': 'ListItem', position: 2, name: v.shortName, item: url },
    ],
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: v.name,
    serviceType: v.keywords[0],
    url,
    description: v.metaDescription,
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'City', name: 'Adelaide', containedInPlace: { '@type': 'State', name: 'South Australia' } },
  }

  const related = v.related
    .map(s => getVerticalBySlug(s))
    .filter((r): r is NonNullable<typeof r> => Boolean(r))

  return (
    <div style={{ backgroundColor: '#F7F9FC' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      {/* Hero */}
      <section className="pt-36 pb-20" style={{ backgroundColor: '#0D1F3C', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <Link
            href="/commercial-cleaning"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white/70 text-sm mb-8 transition-colors"
          >
            <ArrowLeft size={14} />
            Commercial cleaning
          </Link>
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: '#2A7FBC' }}>
            {v.eyebrow}
          </p>
          <h1
            className="text-white text-4xl md:text-5xl lg:text-[52px] font-bold leading-[1.08] mb-5"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            {v.headline}
          </h1>
          <p className="text-white/55 text-lg max-w-2xl leading-relaxed mb-8">{v.subheadline}</p>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <a
              href="#enquire"
              className="inline-flex items-center justify-center gap-2.5 text-white font-semibold px-7 py-3.5 rounded-lg text-base transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: '#2A7FBC' }}
            >
              Get a free quote
              <ArrowRight size={17} />
            </a>
            <a
              href={`tel:${business.phone}`}
              className="inline-flex items-center justify-center gap-2.5 text-white font-semibold px-7 py-3.5 rounded-lg text-base"
              style={{ border: '1.5px solid rgba(255,255,255,0.2)' }}
            >
              <Phone size={16} />
              {business.phoneDisplay}
            </a>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {trustPoints.map(t => (
              <li key={t} className="flex items-center gap-2 text-white/60 text-sm">
                <Check size={14} style={{ color: '#1F7A5C' }} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Intro + standard + included */}
      <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-14 items-start">
          <div>
            {v.intro.map(p => (
              <p key={p.slice(0, 32)} className="text-base leading-relaxed mb-5" style={{ color: '#4A5568' }}>
                {p}
              </p>
            ))}
            <div
              className="rounded-xl p-5 flex gap-3 items-start mt-8"
              style={{ backgroundColor: 'rgba(31,122,92,0.07)', border: '1px solid rgba(31,122,92,0.18)' }}
            >
              <div className="w-1 min-h-[2.5rem] rounded-full shrink-0 mt-0.5" style={{ backgroundColor: '#1F7A5C' }} />
              <div>
                <p className="text-xs font-bold tracking-wider uppercase mb-1" style={{ color: '#1F7A5C' }}>
                  What the rules expect
                </p>
                <p className="text-sm font-semibold mb-1" style={{ color: '#0D1F3C' }}>
                  {v.standard.title}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: '#4A5568' }}>
                  {v.standard.detail}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-8" style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.07)' }}>
            <h2 className="text-xs font-bold tracking-[0.22em] uppercase mb-6" style={{ color: '#6B7A8D' }}>
              What&apos;s included
            </h2>
            <ul className="space-y-4">
              {v.included.map(point => (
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
            <a
              href="#enquire"
              className="mt-8 w-full inline-flex items-center justify-center gap-2 text-white font-semibold py-3.5 rounded-lg text-sm"
              style={{ backgroundColor: '#2A7FBC' }}
            >
              Get a free quote
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* Key needs */}
      <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <h2
            className="text-2xl md:text-3xl font-bold mb-10"
            style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            What our {v.shortName.toLowerCase()} cleaning covers
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {v.keyNeeds.map(need => (
              <div
                key={need.title}
                className="rounded-xl p-6"
                style={{ backgroundColor: '#ffffff', border: '1px solid rgba(13,31,60,0.07)' }}
              >
                <h3 className="text-sm font-bold mb-2" style={{ color: '#0D1F3C' }}>
                  {need.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6B7A8D' }}>
                  {need.detail}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-xl p-6" style={{ backgroundColor: '#ffffff', border: '1px solid rgba(13,31,60,0.07)' }}>
            <h3 className="text-sm font-bold mb-2" style={{ color: '#0D1F3C' }}>
              How often you need a clean
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: '#6B7A8D' }}>
              {v.schedule}
            </p>
          </div>
        </div>
      </section>

      <VerticalDeepDive v={v} />

      {v.guide && (
        <section className="pb-4" style={{ backgroundColor: '#ffffff' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-10">
            <p className="text-sm" style={{ color: '#6B7A8D' }}>
              {v.guide.text}{' '}
              <Link href={`/guides/${v.guide.slug}`} className="font-semibold underline" style={{ color: '#2A7FBC' }}>
                {v.guide.label}
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      <HowItWorks />

      <FaqList heading={`${v.name}: common questions`} faqs={v.faqs} />

      <EnquirySection
        heading={`Get a quote for ${v.shortName.toLowerCase()} cleaning`}
        intro="Tell us about your site and we will book a free walkthrough, then send a written scope and a fixed price."
        source={`commercial-${v.slug}`}
        defaultSiteType={v.siteType}
      />

      {/* Related */}
      <section className="py-16" style={{ backgroundColor: '#ffffff', borderTop: '1px solid rgba(13,31,60,0.06)' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <h2 className="text-xs font-bold tracking-[0.22em] uppercase mb-6" style={{ color: '#6B7A8D' }}>
            We also clean
          </h2>
          <div className="flex flex-wrap gap-3">
            {related.map(r => (
              <Link
                key={r.slug}
                href={`/commercial-cleaning/${r.slug}`}
                className="text-sm px-4 py-2 rounded-full"
                style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.12)', color: '#0D1F3C' }}
              >
                {r.shortName}
              </Link>
            ))}
            {v.medicalLink && (
              <Link
                href={v.medicalLink.href}
                className="text-sm px-4 py-2 rounded-full"
                style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.12)', color: '#0D1F3C' }}
              >
                {v.medicalLink.label}
              </Link>
            )}
            <Link
              href="/services"
              className="text-sm px-4 py-2 rounded-full"
              style={{ backgroundColor: 'rgba(42,127,188,0.08)', border: '1px solid rgba(42,127,188,0.25)', color: '#2A7FBC' }}
            >
              Medical and clinic cleaning
            </Link>
            <Link
              href="/cleaning-companies-adelaide"
              className="text-sm px-4 py-2 rounded-full"
              style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.12)', color: '#0D1F3C' }}
            >
              Cleaning companies Adelaide
            </Link>
            <Link
              href="/facility-management-adelaide"
              className="text-sm px-4 py-2 rounded-full"
              style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.12)', color: '#0D1F3C' }}
            >
              Facility management Adelaide
            </Link>
          </div>
        </div>
      </section>

      <AreasServed label={v.name.replace(' Adelaide', '')} />
    </div>
  )
}
