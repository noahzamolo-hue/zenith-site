import { faqs } from '@/lib/faqs'

/* Answered questions for service pages, using the same answers as the
   home page FAQ. Uses <details> so it needs no JavaScript. */
const SERVICE_PAGE_QUESTIONS = [
  'What is the free compliance walkthrough?',
  'How is pricing structured?',
  "Do you work after hours so patients aren't disrupted?",
  'How does RACGP documentation actually work?',
  'Will we get the same cleaners every visit?',
  'What happens if something is missed or not done properly?',
  'Are your cleaners specifically trained for medical environments?',
  'How long does it take to get started?',
]

export const serviceFaqs = SERVICE_PAGE_QUESTIONS
  .map(q => faqs.find(f => f.q === q))
  .filter((f): f is (typeof faqs)[number] => Boolean(f))

export default function ServiceFAQ({ heading }: { heading: string }) {
  return (
    <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
      <div className="max-w-3xl mx-auto px-6 lg:px-10">
        <h2
          className="text-2xl md:text-3xl font-bold mb-8"
          style={{ color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          {heading}
        </h2>
        <div className="space-y-3">
          {serviceFaqs.map(f => (
            <details
              key={f.q}
              className="group rounded-xl p-5"
              style={{ backgroundColor: '#ffffff', border: '1px solid rgba(13,31,60,0.07)' }}
            >
              <summary className="cursor-pointer text-sm font-semibold list-none flex justify-between gap-4" style={{ color: '#0D1F3C' }}>
                {f.q}
                <span className="shrink-0 transition-transform group-open:rotate-45" style={{ color: '#2A7FBC' }}>+</span>
              </summary>
              <p className="text-sm leading-relaxed mt-3" style={{ color: '#6B7A8D' }}>
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
