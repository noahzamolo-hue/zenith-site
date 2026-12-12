import type { VerticalFaq } from '@/lib/commercialVerticals'

interface Props {
  heading: string
  faqs: VerticalFaq[]
}

/** FAQ accordion with FAQPage schema. Uses native details/summary, so it works without JavaScript. */
export default function FaqList({ heading, faqs }: Props) {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <h2
          className="text-2xl md:text-3xl font-bold mb-8"
          style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          {heading}
        </h2>
        <div className="space-y-3">
          {faqs.map(f => (
            <details
              key={f.q}
              className="group rounded-xl px-6 py-4"
              style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.07)' }}
            >
              <summary
                className="cursor-pointer list-none flex justify-between gap-4 text-sm font-semibold"
                style={{ color: '#0D1F3C' }}
              >
                {f.q}
                <span className="shrink-0 transition-transform group-open:rotate-45" style={{ color: '#2A7FBC' }} aria-hidden>
                  +
                </span>
              </summary>
              <p className="text-sm leading-relaxed mt-3" style={{ color: '#4A5568' }}>
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
