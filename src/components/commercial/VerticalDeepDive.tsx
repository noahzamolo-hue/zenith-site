import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import type { CommercialVertical } from '@/lib/commercialVerticals'

const heading = { color: '#0D1F3C', fontFamily: 'var(--font-playfair), Georgia, serif' }
const card = { backgroundColor: '#ffffff', border: '1px solid rgba(13,31,60,0.07)' }

/** Deeper sections for the highest-volume vertical pages. Each block only renders if the vertical has it. */
export default function VerticalDeepDive({ v }: { v: CommercialVertical }) {
  const { siteKinds, taskSchedule, frequencies, cost, switching } = v
  if (!siteKinds && !taskSchedule && !frequencies && !cost && !switching) return null

  return (
    <>
      {siteKinds && (
        <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
          <div className="max-w-5xl mx-auto px-6 lg:px-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-10" style={heading}>
              {siteKinds.heading}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {siteKinds.items.map(item => (
                <div key={item.title} className="rounded-xl p-6" style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.07)' }}>
                  <h3 className="text-sm font-bold mb-2" style={{ color: '#0D1F3C' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#6B7A8D' }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {taskSchedule && (
        <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
          <div className="max-w-5xl mx-auto px-6 lg:px-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3" style={heading}>
              {taskSchedule.heading}
            </h2>
            <p className="text-base leading-relaxed mb-8 max-w-3xl" style={{ color: '#4A5568' }}>
              {taskSchedule.intro}
            </p>
            <div className="overflow-x-auto rounded-xl" style={card}>
              <table className="w-full text-sm text-left min-w-[640px]">
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(13,31,60,0.08)' }}>
                    <th className="p-4 font-bold" style={{ color: '#0D1F3C' }}>Area</th>
                    <th className="p-4 font-bold" style={{ color: '#0D1F3C' }}>Every visit</th>
                    <th className="p-4 font-bold" style={{ color: '#0D1F3C' }}>Weekly to quarterly</th>
                  </tr>
                </thead>
                <tbody>
                  {taskSchedule.rows.map(r => (
                    <tr key={r.area} style={{ borderBottom: '1px solid rgba(13,31,60,0.05)' }}>
                      <td className="p-4 font-semibold align-top" style={{ color: '#0D1F3C' }}>{r.area}</td>
                      <td className="p-4 align-top leading-relaxed" style={{ color: '#4A5568' }}>{r.everyVisit}</td>
                      <td className="p-4 align-top leading-relaxed" style={{ color: '#6B7A8D' }}>{r.periodic}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {(frequencies || cost) && (
        <section className="py-20" style={{ backgroundColor: '#ffffff' }}>
          <div className="max-w-5xl mx-auto px-6 lg:px-10 grid md:grid-cols-2 gap-12 items-start">
            {frequencies && (
              <div>
                <h2 className="text-2xl font-bold mb-6" style={heading}>
                  {frequencies.heading}
                </h2>
                <ul className="space-y-4">
                  {frequencies.rows.map(r => (
                    <li key={r.visits} className="rounded-xl p-5" style={{ backgroundColor: '#F7F9FC', border: '1px solid rgba(13,31,60,0.07)' }}>
                      <p className="text-sm font-bold mb-1" style={{ color: '#2A7FBC' }}>{r.visits}</p>
                      <p className="text-sm leading-relaxed" style={{ color: '#4A5568' }}>{r.suits}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {cost && (
              <div>
                <h2 className="text-2xl font-bold mb-4" style={heading}>
                  {cost.heading}
                </h2>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#4A5568' }}>{cost.intro}</p>
                <ul className="space-y-3 mb-6">
                  {cost.factors.map(f => (
                    <li key={f} className="flex gap-3 items-start text-sm leading-relaxed" style={{ color: '#0D1F3C' }}>
                      <Check size={15} className="shrink-0 mt-0.5" style={{ color: '#1F7A5C' }} />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed mb-6" style={{ color: '#4A5568' }}>{cost.close}</p>
                <a
                  href="#enquire"
                  className="inline-flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-lg text-sm"
                  style={{ backgroundColor: '#2A7FBC' }}
                >
                  Book a free walkthrough
                  <ArrowRight size={15} />
                </a>
              </div>
            )}
          </div>
        </section>
      )}

      {switching && (
        <section className="py-20" style={{ backgroundColor: '#F7F9FC' }}>
          <div className="max-w-3xl mx-auto px-6 lg:px-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3" style={heading}>
              {switching.heading}
            </h2>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#4A5568' }}>{switching.intro}</p>
            <ol className="space-y-4">
              {switching.steps.map((step, i) => (
                <li key={step} className="flex gap-4 items-start rounded-xl p-5" style={card}>
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ backgroundColor: '#0D1F3C' }}
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed" style={{ color: '#4A5568' }}>{step}</span>
                </li>
              ))}
            </ol>
            <p className="text-sm mt-8" style={{ color: '#6B7A8D' }}>
              Looking at other kinds of commercial cleaning too?{' '}
              <Link href="/commercial-cleaning" className="font-semibold underline" style={{ color: '#2A7FBC' }}>
                See all our commercial cleaning services
              </Link>
              .
            </p>
          </div>
        </section>
      )}
    </>
  )
}
