"use client";

import { motion } from "framer-motion";
import { AlertTriangle, XCircle, FileX, Clock } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];
const fadeUp = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

const pains = [
  {
    Icon: XCircle,
    title: "Promises not kept",
    body: "No checklist, no photos, no way to check.",
  },
  {
    Icon: FileX,
    title: "Accreditation exposure",
    body: "For clinics, a gap with no records puts accreditation at risk.",
  },
  {
    Icon: AlertTriangle,
    title: "Inconsistent service",
    body: "A different cleaner every few weeks.",
  },
  {
    Icon: Clock,
    title: "No after-hours reliability",
    body: "Evening and weekend cleans treated as optional.",
  },
];

export default function ProblemSection() {
  return (
    <section className="py-24 md:py-32" style={{ backgroundColor: "#ffffff" }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
          {/* Left — copy */}
          <div>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "0px 0px 140px 0px" }}
              className="text-xs font-bold tracking-[0.28em] uppercase mb-4"
              style={{ color: "#2A7FBC" }}
            >
              The Problem
            </motion.p>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "0px 0px 140px 0px" }}
              transition={{ delay: 0.08 }}
              className="text-3xl md:text-4xl lg:text-[42px] font-bold leading-[1.1] mb-6"
              style={{
                color: "#0D1F3C",
                fontFamily: "var(--font-playfair), Georgia, serif",
              }}
            >
              Most cleaners can&apos;t
              <span style={{ color: "#2A7FBC" }}> prove the work was done</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "0px 0px 140px 0px" }}
              transition={{ delay: 0.06 }}
              className="text-base leading-relaxed mb-10"
              style={{ color: "#6B7A8D" }}
            >
              Standards slip, crews change, and nobody can show what was cleaned.
              In a clinic, that can also cost you accreditation.
            </motion.p>

            <div className="grid sm:grid-cols-2 gap-5">
              {pains.map(({ Icon, title, body }, i) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "0px 0px 140px 0px" }}
                  transition={{ delay: 0.04 * i }}
                  className="flex gap-4"
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ backgroundColor: "rgba(13,31,60,0.05)" }}
                  >
                    <Icon size={16} style={{ color: "#0D1F3C" }} />
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold mb-1"
                      style={{ color: "#0D1F3C" }}
                    >
                      {title}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: "#6B7A8D" }}>
                      {body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — stat callout */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "0px 0px 140px 0px" }}
            transition={{ delay: 0.06 }}
            className="lg:sticky lg:top-32"
          >
            <div
              className="rounded-2xl p-10 relative overflow-hidden"
              style={{ backgroundColor: "#F7F9FC", border: "1px solid rgba(13,31,60,0.06)" }}
            >
              {/* Decorative accent */}
              <div
                className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
                style={{ backgroundColor: "#2A7FBC" }}
              />

              <p
                className="text-xs font-bold tracking-[0.25em] uppercase mb-5"
                style={{ color: "#2A7FBC" }}
              >
                It&apos;s not about clean — it&apos;s about evidence
              </p>

              <p
                className="text-2xl md:text-[28px] font-bold leading-[1.25] mb-4"
                style={{
                  color: "#0D1F3C",
                  fontFamily: "var(--font-playfair), Georgia, serif",
                }}
              >
                &quot;We clean regularly&quot; isn&apos;t proof.
              </p>
              <p className="text-sm leading-relaxed" style={{ color: "#6B7A8D" }}>
                A photo checklist after every clean shows what was done, room by
                room. For clinics and childcare, it&apos;s also the record auditors ask for.
              </p>

              <div
                className="mt-8 pt-6"
                style={{ borderTop: "1px solid rgba(13,31,60,0.06)" }}
              >
                <p
                  className="text-xs font-semibold tracking-wider uppercase mb-3"
                  style={{ color: "#1F7A5C" }}
                >
                  The Zenith difference
                </p>
                {[
                  "Photo checklist after every clean",
                  "Same team every visit, with a named contact",
                  "Scope matched to your industry's rules",
                ].map((point) => (
                  <div key={point} className="flex gap-2.5 items-start mb-2.5">
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                      style={{ backgroundColor: "rgba(31,122,92,0.12)" }}
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: "#1F7A5C" }}
                      />
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "#0D1F3C" }}>
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
