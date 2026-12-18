"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const types = [
  // image: placeholder photos, swap for Zenith's own site photos when ready
  { slug: "gp-practice", name: "GP Practices", standard: "RACGP GP4.1", detail: "Accreditation-ready documentation for general practice", image: "/home/gp-practice.webp" },
  { slug: "medical-centre", name: "Medical Centres", standard: "RACGP GP4.1", detail: "Multi-room zone mapping for high-volume centres", image: "/home/medical-centre.webp" },
  { slug: "specialist-clinic", name: "Specialist Clinics", standard: "RACGP + specialist standards", detail: "Procedure-room grade disinfection" },
  { slug: "day-surgery", name: "Day Surgeries", standard: "NSQHS Standard 3", detail: "Theatre terminal cleaning, surveyor-ready records" },
  { slug: "allied-health", name: "Allied Health", standard: "AHPRA aligned", detail: "Physio, chiro, psychology, OT, speech therapy" },
  { slug: "dental-clinic", name: "Dental Clinics", standard: "ADA guidelines", detail: "Aerosol-aware protocols, surgery disinfection" },
  { slug: "pathology", name: "Pathology Centres", standard: "NATA aligned", detail: "Specimen-area safe, quality-system documentation" },
  { slug: "radiology", name: "Radiology & Imaging", standard: "Health facility guidelines", detail: "Equipment-safe cleaning, high patient throughput" },
  { slug: "aged-care", name: "Aged Care Facilities", standard: "ACQSC Standards", detail: "Outbreak-ready protocols, quality assessor documentation" },
  { slug: "pharmacy", name: "Pharmacies", standard: "QCPP aligned", detail: "Dispensary, consulting rooms and retail floor" },
  { slug: "veterinary", name: "Veterinary Clinics", standard: "ASAV / premises standards", detail: "Animal-safe products, isolation-aware protocols" },
];

export default function ClinicTypesGrid() {
  return (
    <section className="py-24 md:py-32" style={{ backgroundColor: "#F7F9FC" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px 140px 0px" }}
          className="text-xs font-bold tracking-[0.28em] uppercase mb-4"
          style={{ color: "#2A7FBC" }}
        >
          Medical and healthcare
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px 140px 0px" }}
          transition={{ delay: 0.08 }}
          className="text-3xl md:text-4xl lg:text-[42px] font-bold leading-[1.1] mb-4 max-w-2xl"
          style={{ color: "#0D1F3C", fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          Our specialty: every clinic type
          <span style={{ color: "#2A7FBC" }}> cleaned to its own standard.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px 140px 0px" }}
          transition={{ delay: 0.06 }}
          className="text-base mb-12 max-w-xl leading-relaxed"
          style={{ color: "#6B7A8D" }}
        >
          Find your clinic type to see what we do and which standard applies.
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {types.map((t, i) => (
            <motion.div
              key={t.slug}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px 140px 0px" }}
              transition={{ duration: 0.4, delay: i * 0.03 }}
            >
              <Link
                href={`/services/${t.slug}`}
                className="group relative overflow-hidden flex flex-col h-full rounded-xl p-6 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: t.image ? "#0D1F3C" : "#ffffff",
                  border: "1px solid rgba(13,31,60,0.08)",
                }}
              >
                {t.image && (
                  <>
                    <Image
                      src={t.image}
                      alt=""
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: "linear-gradient(180deg, rgba(13,31,60,0.72) 0%, rgba(13,31,60,0.9) 100%)" }}
                    />
                  </>
                )}
                <span
                  className="relative text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full w-fit mb-4"
                  style={{
                    backgroundColor: t.image ? "rgba(255,255,255,0.15)" : "rgba(42,127,188,0.1)",
                    color: t.image ? "#ffffff" : "#2A7FBC",
                  }}
                >
                  {t.standard}
                </span>
                <span
                  className="relative text-base font-bold mb-2 group-hover:text-[#2A7FBC] transition-colors"
                  style={{ color: t.image ? "#ffffff" : "#0D1F3C" }}
                >
                  {t.name}
                </span>
                <span className="relative text-xs leading-relaxed mb-4" style={{ color: t.image ? "rgba(255,255,255,0.8)" : "#9CA3AF" }}>
                  {t.detail}
                </span>
                <span
                  className="relative mt-auto text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all"
                  style={{ color: t.image ? "#7FC0EC" : "#2A7FBC" }}
                >
                  See what&apos;s included <ArrowRight size={12} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
        <p className="mt-10 text-sm leading-relaxed" style={{ color: "#4A5568" }}>
          We also clean beyond clinics, including{" "}
          <Link href="/commercial-cleaning/childcare-cleaning" className="font-semibold underline underline-offset-2" style={{ color: "#2A7FBC" }}>
            childcare and early learning centres
          </Link>
          , 
          <Link href="/commercial-cleaning/office-cleaning" className="font-semibold underline underline-offset-2" style={{ color: "#2A7FBC" }}>
            offices
          </Link>
          , 
          <Link href="/commercial-cleaning/school-cleaning" className="font-semibold underline underline-offset-2" style={{ color: "#2A7FBC" }}>
            schools
          </Link> 
          and 
          <Link href="/commercial-cleaning/gym-cleaning" className="font-semibold underline underline-offset-2" style={{ color: "#2A7FBC" }}>
            gyms
          </Link>
          . 
          <Link href="/commercial-cleaning" className="font-semibold underline underline-offset-2" style={{ color: "#2A7FBC" }}>
            See all commercial cleaning
          </Link>
          , or read why businesses choose us over other 
          <Link href="/cleaning-companies-adelaide" className="font-semibold underline underline-offset-2" style={{ color: "#2A7FBC" }}>
            cleaning companies in Adelaide
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
