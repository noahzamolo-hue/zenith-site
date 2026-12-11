import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import { business, sameAs, BUSINESS_ID, SITE_URL } from "@/lib/business";
import { locations } from "@/lib/locations";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default:
      "Zenith Facility Management | RACGP Compliant Medical Cleaning Adelaide",
    template: "%s | Zenith Facility Management",
  },
  description:
    "Clinical-grade medical cleaning for Adelaide GP practices, specialist clinics, allied health, day surgeries, dental, and medical centres. RACGP GP4.1 compliant. Book your free compliance walkthrough today.",
  metadataBase: new URL("https://zenithfacilitymanagement.com.au"),
  openGraph: {
    siteName: "Zenith Facility Management",
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": BUSINESS_ID,
    name: business.name,
    legalName: business.legalName,
    taxID: business.abn,
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'ACN', value: business.acn },
      { '@type': 'PropertyValue', propertyID: 'ABN', value: business.abn },
    ],
    logo: business.logo,
    image: business.image,
    ...(sameAs.length ? { sameAs } : {}),
    description:
      "RACGP GP4.1 compliant medical and clinical cleaning for Adelaide GP practices, specialist clinics, allied health, day surgeries, dental clinics, pathology centres, radiology centres, and medical centres.",
    url: SITE_URL,
    telephone: business.phone,
    email: business.email,
    areaServed: [
      { "@type": "City", name: "Adelaide" },
      ...locations.map((l) => ({
        "@type": "Place",
        name: `${l.suburb}, South Australia`,
      })),
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Adelaide",
      addressRegion: "SA",
      addressCountry: "AU",
    },
    openingHours: "Mo-Fr 06:00-20:00",
    priceRange: "$$",
    knowsAbout: [
      "RACGP GP4.1 compliance",
      "Medical cleaning",
      "Clinical cleaning",
      "Infection control",
      "TGA-approved disinfectants",
      "GP practice cleaning",
      "Specialist clinic cleaning",
      "Allied health cleaning",
      "Day surgery cleaning",
      "Dental clinic cleaning",
      "Pathology cleaning",
      "Radiology cleaning",
      "Commercial cleaning",
      "Office cleaning",
      "Childcare centre cleaning",
      "School cleaning",
      "Gym cleaning",
      "Retail cleaning",
      "Strata cleaning",
      "Warehouse and industrial cleaning",
      "Builders cleaning",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Medical Cleaning Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Medical Clinic Cleaning",
            areaServed: "Adelaide SA",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "RACGP Compliance Audit",
            areaServed: "Adelaide SA",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Ongoing Maintenance Program",
            areaServed: "Adelaide SA",
          },
        },
      ],
    },
  };

  return (
    <html lang="en">
      {process.env.NEXT_PUBLIC_GTM_ID && (
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
      )}
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </head>
      <body
        className={`${inter.className} ${playfair.variable} min-h-screen flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}
