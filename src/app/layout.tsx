import type { Metadata } from "next";
import { Poppins, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const SITE_URL = "https://www.toothluxedental.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ToothLuxe Dental & Implant Centre | Best Dentist in Gandhinagar",
    template: "%s | ToothLuxe Dental Gandhinagar",
  },
  description:
    "ToothLuxe Dental & Implant Centre in Gandhinagar — led by Dr. Rajal Raol. Expert in dental implants, root canal treatment, braces, smile makeover & more. Book now!",
  keywords: [
    "best dentist in Gandhinagar",
    "dental implant clinic Gandhinagar",
    "root canal treatment near me",
    "smile makeover Gandhinagar",
    "ToothLuxe dental",
    "Dr Rajal Raol dentist",
    "Kudasan dentist",
    "teeth whitening Gandhinagar",
    "braces Gandhinagar",
    "children dentist Gandhinagar",
  ],
  authors: [{ name: "Dr. Rajal Raol", url: SITE_URL }],
  creator: "ToothLuxe Dental & Implant Centre",
  publisher: "ToothLuxe Dental & Implant Centre",
  category: "Healthcare",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "ToothLuxe Dental & Implant Centre",
    title: "ToothLuxe Dental & Implant Centre | Best Dentist in Gandhinagar",
    description:
      "Premium dental care in Gandhinagar — dental implants, cosmetic dentistry, root canal & more. Led by certified implantologist Dr. Rajal Raol.",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: "ToothLuxe Dental & Implant Centre, Gandhinagar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ToothLuxe Dental & Implant Centre | Best Dentist in Gandhinagar",
    description:
      "Premium dental care in Gandhinagar — dental implants, cosmetic dentistry, root canal & more.",
    images: ["/images/hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Dentist", "MedicalClinic"],
  name: "ToothLuxe Dental & Implant Centre",
  description:
    "Premium dental clinic in Gandhinagar offering dental implants, root canal treatment, cosmetic dentistry, braces, aligners, and pediatric dental care.",
  url: SITE_URL,
  telephone: "+91-000-000-0000",
  email: "hello@toothluxe.com",
  image: `${SITE_URL}/images/hero.png`,
  logo: `${SITE_URL}/images/toothluxe_logo.png`,
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, Credit Card, Debit Card, UPI",
  address: {
    "@type": "PostalAddress",
    streetAddress: "102 Kabir Shilp, Opp Landmark",
    addressLocality: "Kudasan",
    addressRegion: "Gandhinagar",
    postalCode: "382421",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 23.1895,
    longitude: 72.6258,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "20:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/toothluxedental",
    "https://www.instagram.com/toothluxedental",
  ],
  hasMap: "https://maps.google.com/?q=ToothLuxe+Dental+Kudasan+Gandhinagar",
  medicalSpecialty: "Dentistry",
  availableService: [
    "Dental Implants",
    "Root Canal Treatment",
    "Teeth Whitening",
    "Dental Braces",
    "Clear Aligners",
    "Porcelain Veneers",
    "Crowns and Bridges",
    "Dentures",
    "Children Dentistry",
    "Full Mouth Reconstruction",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "250",
    bestRating: "5",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${poppins.variable} ${playfair.variable} overflow-x-hidden w-full`}>
        <div className="relative w-full overflow-x-hidden">
          {children}
        </div>
        <Script
          id="local-business-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
