import Link from "next/link";
import { ArrowRight, HeartPulse } from "lucide-react";

/* Sector tiles straight under the hero, so every kind of business sees
   itself on the first screen. Medical first and biggest: it is Zenith's
   specialty and the proof of the standard everything else is cleaned to. */

const sectors = [
  { name: "Offices", line: "After-hours cleans, same team every visit", href: "/commercial-cleaning/office-cleaning" },
  { name: "Childcare", line: "Infection control for early learning centres", href: "/commercial-cleaning/childcare-cleaning" },
  { name: "Schools", line: "Classrooms and toilets cleaned after the bell", href: "/commercial-cleaning/school-cleaning" },
  { name: "Gyms", line: "Equipment and change rooms disinfected", href: "/commercial-cleaning/gym-cleaning" },
  { name: "Aged care", line: "Outbreak-ready, documented cleaning", href: "/services/aged-care" },
  { name: "Retail", line: "Shop floors and glass ready before you open", href: "/commercial-cleaning/retail-cleaning" },
  { name: "Strata", line: "Lobbies, lifts and car parks, photo-reported", href: "/commercial-cleaning/strata-cleaning" },
  { name: "Warehouses", line: "Offices and amenities around your shifts", href: "/commercial-cleaning/warehouse-cleaning" },
  { name: "Builders cleans", line: "Handover-ready fit-outs and new builds", href: "/commercial-cleaning/builders-cleaning" },
];

export default function SectorTiles() {
  return (
    <section className="py-16 md:py-20" style={{ backgroundColor: "#F7F9FC" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <h2
          className="text-3xl md:text-4xl font-bold leading-tight mb-3"
          style={{ color: "#0D1F3C", fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          What we clean across Adelaide
        </h2>
        <p className="text-base mb-10 max-w-xl" style={{ color: "#6B7A8D" }}>
          Businesses and clinics only. Pick your type of site.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/services"
            className="group col-span-2 lg:row-span-2 rounded-2xl p-7 flex flex-col justify-between min-h-[220px] transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: "#0D1F3C" }}
          >
            <div>
              <HeartPulse size={24} style={{ color: "#2A7FBC" }} />
              <h3
                className="text-white text-2xl md:text-3xl font-bold mt-4 mb-2"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                Medical and healthcare
              </h3>
              <p className="text-white/65 text-sm md:text-base max-w-sm">
                Our specialty. GP practices, medical centres, dental, day surgery and allied health, cleaned to
                accreditation standards.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: "#2A7FBC" }}>
              See medical cleaning
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>

          {sectors.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className="group rounded-2xl p-5 flex flex-col justify-between transition-shadow hover:shadow-lg"
              style={{ backgroundColor: "#ffffff", border: "1px solid rgba(13,31,60,0.08)" }}
            >
              <div>
                <h3 className="text-base font-bold mb-1 group-hover:text-[#2A7FBC] transition-colors" style={{ color: "#0D1F3C" }}>
                  {s.name}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "#6B7A8D" }}>
                  {s.line}
                </p>
              </div>
              <ArrowRight size={14} className="mt-3" style={{ color: "#2A7FBC" }} />
            </Link>
          ))}
        </div>

        <p className="mt-8 text-sm" style={{ color: "#4A5568" }}>
          Comparing providers? See how we stack up against other{" "}
          <Link href="/cleaning-companies-adelaide" className="font-semibold underline underline-offset-2" style={{ color: "#2A7FBC" }}>
            cleaning companies in Adelaide
          </Link>
          . Managing a building or several sites? See our{" "}
          <Link href="/facility-management-adelaide" className="font-semibold underline underline-offset-2" style={{ color: "#2A7FBC" }}>
            facility management cleaning in Adelaide
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
