"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/proof";

type Props = {
  /** Show quotes from this clinic type first. */
  clinicType?: string;
};



export default function SocialProof({ clinicType }: Props) {
  // Real quotes only (src/lib/proof.ts). Hidden until there are some.
  if (testimonials.length === 0) return null;
  const ordered = clinicType
    ? [...testimonials].sort(
        (a, b) => Number(b.clinicType === clinicType) - Number(a.clinicType === clinicType),
      )
    : testimonials;

  return (
    <section className="py-24 md:py-32" style={{ backgroundColor: "#ffffff" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-bold tracking-[0.28em] uppercase mb-4"
            style={{ color: "#2A7FBC" }}
          >
            Practice Managers Trust Zenith
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="text-3xl md:text-4xl font-bold leading-tight"
            style={{
              color: "#0D1F3C",
              fontFamily: "var(--font-playfair), Georgia, serif",
            }}
          >
            Heard from the people
            <br />
            who matter most
          </motion.h2>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {ordered.slice(0, 4).map(({ quote, author, practice }, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="rounded-2xl p-8 flex flex-col"
              style={{
                backgroundColor: "#F7F9FC",
                border: "1px solid rgba(13,31,60,0.06)",
              }}
            >
              <Quote
                size={28}
                className="mb-6 shrink-0"
                style={{ color: "#2A7FBC", opacity: 0.5 }}
              />
              <p
                className="text-base leading-[1.75] flex-1 mb-8"
                style={{ color: "#0D1F3C" }}
              >
                &ldquo;{quote}&rdquo;
              </p>
              <div
                className="pt-5 flex items-center gap-4"
                style={{ borderTop: "1px solid rgba(13,31,60,0.07)" }}
              >
                <div>
                  <p
                    className="text-sm font-semibold leading-none mb-1"
                    style={{ color: "#0D1F3C" }}
                  >
                    {author}
                  </p>
                  <p className="text-xs" style={{ color: "#6B7A8D" }}>
                    {practice}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
