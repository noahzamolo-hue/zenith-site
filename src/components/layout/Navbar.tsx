"use client";

import Link from "next/link";
import Image from "next/image";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import StarGlow from "@/components/ui/StarGlow";
import { business } from "@/lib/business";

type SubLink = { label: string; href: string };
type NavLink = { label: string; href: string; children?: SubLink[] };

// Kept here as plain lists so the menu doesn't pull the full page content
// into the browser. Update when a service page is added or removed.
const medicalLinks: SubLink[] = [
  { label: "All medical cleaning", href: "/services" },
  { label: "GP Practices", href: "/services/gp-practice" },
  { label: "Medical Centres", href: "/services/medical-centre" },
  { label: "Specialist Clinics", href: "/services/specialist-clinic" },
  { label: "Day Surgeries", href: "/services/day-surgery" },
  { label: "Allied Health", href: "/services/allied-health" },
  { label: "Dental Clinics", href: "/services/dental-clinic" },
  { label: "Pathology Centres", href: "/services/pathology" },
  { label: "Radiology & Imaging", href: "/services/radiology" },
  { label: "Aged Care", href: "/services/aged-care" },
  { label: "Pharmacies", href: "/services/pharmacy" },
  { label: "Veterinary Clinics", href: "/services/veterinary" },
];

const commercialLinks: SubLink[] = [
  { label: "All commercial cleaning", href: "/commercial-cleaning" },
  { label: "Offices", href: "/commercial-cleaning/office-cleaning" },
  { label: "Childcare Centres", href: "/commercial-cleaning/childcare-cleaning" },
  { label: "Schools", href: "/commercial-cleaning/school-cleaning" },
  { label: "Gyms & Fitness", href: "/commercial-cleaning/gym-cleaning" },
  { label: "Retail & Showrooms", href: "/commercial-cleaning/retail-cleaning" },
  { label: "Strata & Body Corporate", href: "/commercial-cleaning/strata-cleaning" },
  { label: "Aged Care", href: "/services/aged-care" },
  { label: "Warehouses & Industrial", href: "/commercial-cleaning/warehouse-cleaning" },
  { label: "Builders Cleaning", href: "/commercial-cleaning/builders-cleaning" },
  { label: "Cleaning Companies Adelaide", href: "/cleaning-companies-adelaide" },
  { label: "Facility Management", href: "/facility-management-adelaide" },
];

const navLinks: NavLink[] = [
  { label: "Medical", href: "/services", children: medicalLinks },
  { label: "Commercial", href: "/commercial-cleaning", children: commercialLinks },
  { label: "About", href: "/about" },
  { label: "Guides", href: "/guides" },
  { label: "Get an Estimate", href: "/estimate" },
  { label: "Contact", href: "/contact" },
];

const PHONE_DISPLAY = business.phoneDisplay;
const PHONE_HREF = `tel:${business.phone}`;

export default function Navbar() {
  const pathname = usePathname();
  const isLightPage = pathname !== "/";
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(isLightPage);
  const [open, setOpen] = useState(false);
  // Which dropdown is open: desktop hover/tap, or a section expanded in the phone menu
  const [menu, setMenu] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(isLightPage || y > 60));

  return (
    <header
      className="fixed inset-x-0 top-0 z-[150] transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "#0D1F3C" : "transparent",
        borderBottom: scrolled
          ? "1px solid rgba(255,255,255,0.08)"
          : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.28)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between py-2">
        {/* Logo */}
        <Link href="/" className="relative flex items-center">
          <Image
            src="/logo.png"
            alt="Zenith Facility Management"
            width={96}
            height={105}
            priority
            className="object-contain"
          />
          <StarGlow top={15} left={48} opacity={0.5} />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, href, children }) =>
            children ? (
              <div
                key={label}
                className="relative"
                onMouseEnter={() => setMenu(label)}
                onMouseLeave={() => setMenu(null)}
              >
                <div className="flex items-center gap-1">
                  <Link
                    href={href}
                    className="text-white/65 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
                  >
                    {label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Show ${label.toLowerCase()} services`}
                    aria-expanded={menu === label}
                    onClick={() => setMenu(menu === label ? null : label)}
                    className="text-white/65 hover:text-white p-0.5"
                  >
                    <ChevronDown size={14} className={`transition-transform ${menu === label ? "rotate-180" : ""}`} />
                  </button>
                </div>
                {/* Always in the page so search engines see the links; shown on hover or tap */}
                <div className={`absolute left-0 top-full pt-3 z-10 ${menu === label ? "block" : "hidden"}`}>
                    <ul
                      className="w-64 rounded-xl py-2 max-h-[70vh] overflow-y-auto"
                      style={{ backgroundColor: "#0D1F3C", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 12px 32px rgba(0,0,0,0.35)" }}
                    >
                      {children.map((c, i) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={() => setMenu(null)}
                            className={`block px-4 py-2 text-sm transition-colors duration-150 hover:bg-white/5 ${
                              i === 0 ? "text-white font-semibold" : "text-white/70 hover:text-white"
                            }`}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
              </div>
            ) : (
              <Link
                key={label}
                href={href}
                className="text-white/65 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
              >
                {label}
              </Link>
            ),
          )}
          <a
            href={PHONE_HREF}
            className="flex items-center gap-1.5 text-white/65 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200"
          >
            <Phone size={15} />
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/contact"
            className="text-white text-sm font-semibold px-5 py-2.5 rounded-lg tracking-wide transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: "#2A7FBC" }}
          >
            Book Free Walkthrough
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-white p-1"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div
          className="md:hidden px-6 pb-8 flex flex-col gap-1 overflow-y-auto max-h-[calc(100dvh-125px)]"
          style={{
            backgroundColor: "#0D1F3C",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {navLinks.map(({ label, href, children }) =>
            children ? (
              <div key={label} style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <button
                  type="button"
                  aria-expanded={mobileSection === label}
                  onClick={() => setMobileSection(mobileSection === label ? null : label)}
                  className="w-full flex items-center justify-between text-white/80 py-3 text-base font-medium"
                >
                  {label}
                  <ChevronDown size={18} className={`transition-transform ${mobileSection === label ? "rotate-180" : ""}`} />
                </button>
                {mobileSection === label && (
                  <div className="pb-3 pl-3 flex flex-col">
                    {children.map((c, i) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        className={`py-2 text-sm ${i === 0 ? "text-white font-semibold" : "text-white/70"}`}
                        onClick={() => setOpen(false)}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={label}
                href={href}
                className="text-white/80 py-3 text-base font-medium"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ),
          )}
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 text-white/80 py-3 text-base font-medium"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            onClick={() => setOpen(false)}
          >
            <Phone size={18} />
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/contact"
            className="mt-4 text-white text-sm font-semibold px-5 py-3.5 rounded-lg text-center"
            style={{ backgroundColor: "#2A7FBC" }}
            onClick={() => setOpen(false)}
          >
            Book Free Walkthrough
          </Link>
        </div>
      )}
    </header>
  );
}
