import Link from 'next/link'
import { business } from '@/lib/business'
import { locations } from '@/lib/locations'

export default function AreasServed({ label }: { label: string }) {
  return (
    <section className="py-14" style={{ backgroundColor: '#ffffff', borderTop: '1px solid rgba(13,31,60,0.06)' }}>
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <h2 className="text-lg font-bold mb-3" style={{ color: '#0D1F3C' }}>
          {label} across Adelaide
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: '#6B7A8D' }}>
          We work across metropolitan Adelaide and the Adelaide Hills, including{' '}
          {locations.map((l, i) => (
            <span key={l.slug}>
              {i > 0 && ', '}
              <Link href={`/locations/${l.slug}`} className="underline decoration-dotted underline-offset-2 hover:text-[#2A7FBC]">
                {l.suburb}
              </Link>
            </span>
          ))}
          . Not sure if we cover your area? Call {business.phoneDisplay}.
        </p>
      </div>
    </section>
  )
}
