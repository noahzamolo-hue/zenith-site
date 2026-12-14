import type { Metadata } from 'next'
import localFont from 'next/font/local'
import EstimateFlow from '@/components/estimate/EstimateFlow'

// Only the estimate tool uses DM Sans and DM Mono, so load them here
// instead of on every page. The files are kept in the repo (OFL licence,
// from @fontsource) so the build doesn't depend on downloading them from Google.
const dmSans = localFont({
  src: [
    { path: './fonts/dm-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/dm-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/dm-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
})
const dmMono = localFont({
  src: [{ path: './fonts/dm-mono-latin-400-normal.woff2', weight: '400', style: 'normal' }],
  variable: '--font-dm-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Get Your Free RACGP Compliance Estimate',
  description:
    'Find out what your RACGP-compliant medical cleaning actually costs. No hidden margins — a full cost breakdown built for your Adelaide practice in under a minute.',
  alternates: { canonical: 'https://zenithfacilitymanagement.com.au/estimate' },
}

export default function EstimatePage() {
  return (
    <div className={`${dmSans.variable} ${dmMono.variable}`}>
      <EstimateFlow />
    </div>
  )
}
