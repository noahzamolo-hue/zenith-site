import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MobileActionBar from '@/components/layout/MobileActionBar'
import AttributionCapture from '@/components/layout/AttributionCapture'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AttributionCapture />
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileActionBar />
    </>
  )
}
