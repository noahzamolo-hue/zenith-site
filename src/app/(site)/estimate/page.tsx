import type { Metadata } from 'next'
import { DM_Sans, DM_Mono } from 'next/font/google'
import EstimateFlow from '@/components/estimate/EstimateFlow'

// Only the estimate tool uses DM Sans and DM Mono, so load them here
// instead of on every page.
const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
})
const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-dm-mono',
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
